"""
경쟁사 상세페이지 자동 분석
- targets.json 의 URL을 Playwright(크롬)로 열어 소스코드·네트워크 요청·화면을 수집
- 호스팅/플랫폼, 전환추적·마케팅 툴, SEO 설정을 규칙 기반으로 탐지
- ANTHROPIC_API_KEY 가 있으면 Claude가 화면 캡처와 텍스트를 보고 상세페이지·오퍼·리뷰를 분석
- 결과를 data.js 로 저장 (대시보드가 바로 읽음)
"""
import base64, io, json, os, re, sys, time, datetime
from collections import Counter
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOG = json.load(open(os.path.join(ROOT, "analyzer", "catalog.json"), encoding="utf-8"))
TARGETS = json.load(open(os.path.join(ROOT, "targets.json"), encoding="utf-8"))
MODEL = os.environ.get("CLAUDE_MODEL", "claude-sonnet-5-5")
API_KEY = os.environ.get("ANTHROPIC_API_KEY", "").strip()
RUN_ID = os.environ.get("GITHUB_RUN_ID", str(int(time.time())))
KST = datetime.timezone(datetime.timedelta(hours=9))

UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 "
      "(KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1")
MAX_SHOTS = 8          # 상세페이지 캡처 조각 수 (Claude에게 보낼 이미지)
SHOT_H = 1800          # 조각 높이(px)
TEXT_LIMIT = 15000


def log(*a):
    print("[analyze]", *a, flush=True)


# ---------------------------------------------------------------- 수집
def collect(page, url):
    reqs = []
    page.on("request", lambda r: reqs.append(r.url))
    resp = page.goto(url, wait_until="domcontentloaded", timeout=45000)
    status = resp.status if resp else 0
    try:
        page.wait_for_load_state("networkidle", timeout=15000)
    except Exception:
        pass
    # 지연 로딩 이미지·스크립트까지 불러오도록 끝까지 스크롤
    last = 0
    for _ in range(40):
        page.mouse.wheel(0, 1500)
        page.wait_for_timeout(350)
        h = page.evaluate("document.body ? document.body.scrollHeight : 0")
        y = page.evaluate("window.scrollY + window.innerHeight")
        if y >= h - 5 and h == last:
            break
        last = h
    # '상세정보 더보기' 같은 펼치기 버튼 시도
    for label in ["상세정보 펼쳐보기", "상세정보 더보기", "상품정보 더보기", "더보기"]:
        try:
            btn = page.get_by_text(label, exact=False).first
            if btn and btn.is_visible(timeout=500):
                btn.click(timeout=1500)
                page.wait_for_timeout(800)
                break
        except Exception:
            pass
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(500)

    html = page.content()
    info = page.evaluate("""() => {
      const m = n => (document.querySelector(`meta[name="${n}"]`)||document.querySelector(`meta[property="${n}"]`)||{}).content || '';
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>s.textContent);
      const imgs = [...document.images].filter(i=>i.naturalWidth>=500 && i.naturalHeight>=300).map(i=>i.currentSrc||i.src);
      const videos = document.querySelectorAll('video, iframe[src*="youtube"], iframe[src*="vimeo"], iframe[src*="tv.naver"]').length;
      const gifs = [...document.images].filter(i=>/\\.gif(\\?|$)/i.test(i.currentSrc||i.src)).length;
      return { title: document.title, desc: m('description'), ogTitle: m('og:title'), ogImage: m('og:image'),
               ogPrice: m('product:price:amount') || m('og:price:amount'), viewport: m('viewport'),
               canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
               ld, imgs, videos, gifs, height: document.body ? document.body.scrollHeight : 0,
               text: document.body ? document.body.innerText : '' };
    }""")

    shots = []
    total_h = min(info["height"] or 0, SHOT_H * MAX_SHOTS)
    try:
        full = page.screenshot(full_page=True, type="jpeg", quality=60)
        shots = slice_shot(full, total_h)
    except Exception as e:
        log("  캡처 실패:", e)
    return {"status": status, "html": html, "requests": reqs, "info": info, "shots": shots}


def slice_shot(jpeg_bytes, limit_h):
    try:
        from PIL import Image
    except ImportError:
        return [jpeg_bytes]
    im = Image.open(io.BytesIO(jpeg_bytes)).convert("RGB")
    w, h = im.size
    h = min(h, limit_h or h)
    out = []
    for top in range(0, h, SHOT_H):
        part = im.crop((0, top, w, min(top + SHOT_H, h)))
        buf = io.BytesIO()
        part.save(buf, "JPEG", quality=60)
        out.append(buf.getvalue())
        if len(out) >= MAX_SHOTS:
            break
    return out


# ---------------------------------------------------------------- 규칙 기반 탐지
def detect_platform(url, blob):
    host = urlparse(url).netloc.lower()
    for p in CATALOG["platforms"]:
        if any(re.search(x, host) for x in p["p"]):
            return p
    scores = []
    for p in CATALOG["platforms"]:
        n = sum(len(re.findall(x, blob, re.I)) for x in p["p"])
        if n:
            scores.append((n, p))
    if scores:
        return sorted(scores, key=lambda s: -s[0])[0][1]
    return {"name": "자체 구축(미확인)", "hosting": "확인 불가"}


def top_cdns(reqs, page_host):
    hosts = Counter()
    for r in reqs:
        h = urlparse(r).netloc.lower()
        if h and re.search(r"\.(jpg|jpeg|png|webp|gif)(\?|$)", r, re.I):
            hosts[h] += 1
    return " · ".join(h for h, _ in hosts.most_common(2)) or page_host


def detect_tools(html, reqs, platform_name):
    blob = html + "\n" + "\n".join(reqs)
    tools = {}
    for cat in CATALOG["techCatalog"]:
        for it in cat["items"]:
            if it["key"] == "metaCapi":
                continue
            hit = any(re.search(p, blob, re.I) for p in it["patterns"])
            if not hit:
                continue
            val = True
            if it.get("idRegex"):
                ids = sorted(set(re.findall(it["idRegex"], blob)))
                ids = [i if isinstance(i, str) else i[0] for i in ids][:3]
                if ids:
                    val = ", ".join(ids)
            tools[it["key"]] = val
    # 스마트스토어는 네이버 전환추적·네이버페이가 기본 탑재
    if platform_name == "네이버 스마트스토어":
        tools.setdefault("naverWcs", "스마트스토어 기본")
        tools.setdefault("naverPay", True)
    # CAPI: 서버 연동이라 직접 탐지 불가 → 흔적으로 추정
    if "metaPixel" in tools:
        if re.search(r"facebook_capi|fb_capi|conversions?[-_]api|capi", blob, re.I):
            tools["metaCapi"] = "추정: CAPI 관련 코드 흔적"
        elif platform_name == "카페24" and re.search(r"fbe|facebook.?channel|meta.?channel", blob, re.I):
            tools["metaCapi"] = "추정: 카페24 페이스북 채널 연동"
    return tools


def detect_seo(info):
    ld = " ".join(info.get("ld") or [])
    return {
        "title": info.get("title", "")[:120],
        "desc": bool(info.get("desc")),
        "og": bool(info.get("ogImage")),
        "schema": bool(re.search(r'"@type"\s*:\s*"Product"', ld)) or bool(ld.strip()),
        "viewport": bool(info.get("viewport")),
    }


def price_from_meta(info):
    for s in info.get("ld") or []:
        m = re.search(r'"price"\s*:\s*"?([\d.]+)', s)
        if m:
            return int(float(m.group(1)))
    if info.get("ogPrice"):
        try:
            return int(float(info["ogPrice"]))
        except ValueError:
            pass
    return None


# ---------------------------------------------------------------- Claude 분석
BRAND_SCHEMA = """{
  "product": "상품명",
  "listPrice": 정가(숫자, 원) 또는 null,
  "salePrice": 판매가(숫자, 원, 쿠폰 적용 전) 또는 null,
  "coupon": "쿠폰 내용 또는 '없음'",
  "shipping": "배송비 조건",
  "gift": "사은품 또는 '없음'",
  "bundle": "묶음·세트 구성 또는 '단품만'",
  "reviews": 리뷰 수(숫자) 또는 null,
  "rating": 평점(숫자) 또는 null,
  "photoReviewPct": 포토리뷰 비중 추정(0~100 숫자) 또는 null,
  "heroMessage": "스크롤 전 첫 화면의 핵심 문구",
  "structure": ["상세페이지 섹션 순서", "..."],
  "length": "짧음|보통|김",
  "video": true/false,
  "gif": true/false,
  "usp": ["핵심 차별점"],
  "trust": ["인증·수상·판매량 등 신뢰 근거"],
  "barriers": ["구매를 망설이게 하는 요소"],
  "praise": ["리뷰에서 반복되는 칭찬"],
  "complaints": ["리뷰에서 반복되는 불만"],
  "scores": {CRITERIA},
  "techNotes": ["설치된 추적툴·플랫폼 특성 중 광고 운영에 영향이 있는 점"]
}"""


def claude(content, max_tokens=4000):
    import anthropic
    client = anthropic.Anthropic(api_key=API_KEY)
    for attempt in range(3):
        try:
            r = client.messages.create(model=MODEL, max_tokens=max_tokens,
                                       messages=[{"role": "user", "content": content}])
            txt = "".join(b.text for b in r.content if getattr(b, "type", "") == "text")
            m = re.search(r"\{[\s\S]*\}", txt)
            return json.loads(m.group(0))
        except Exception as e:
            log("  Claude 호출 재시도:", e)
            time.sleep(5 * (attempt + 1))
    return None


def analyze_brand_ai(t, raw, tech):
    crit = ", ".join(f'"{c["key"]}": 1~5 ({c["label"]}: {c["desc"]})' for c in CATALOG["criteria"])
    schema = BRAND_SCHEMA.replace("{CRITERIA}", "{" + crit + "}")
    text = (raw["info"].get("text") or "")[:TEXT_LIMIT]
    content = [{"type": "text", "text":
        f"너는 한국 이커머스 광고 대행사의 퍼포먼스 마케터다. 아래 상품 상세페이지를 분석해라.\n"
        f"브랜드: {t['name']} ({'내 광고주' if t['type']=='ours' else '경쟁사'})\nURL: {t['url']}\n"
        f"플랫폼: {tech['platform']} / 탐지된 툴: {', '.join(tech['tools'].keys()) or '없음'}\n\n"
        f"첨부 이미지는 모바일 화면으로 위에서부터 순서대로 캡처한 상세페이지다. 상세페이지는 대부분 이미지라 "
        f"글자보다 이미지 속 문구·구성을 중심으로 읽어라. 보이지 않는 값은 추측하지 말고 null 또는 '확인 불가'로 둬라.\n"
        f"점수는 같은 카테고리 경쟁 상품과 비교한다고 가정하고 엄격하게 매겨라.\n\n"
        f"페이지 텍스트 일부:\n{text}\n\n"
        f"아래 JSON 형식으로만 답해라. 다른 말 없이 JSON만.\n{schema}"}]
    for s in raw["shots"]:
        content.append({"type": "image", "source": {"type": "base64", "media_type": "image/jpeg",
                                                    "data": base64.b64encode(s).decode()}})
    return claude(content)


def analyze_summary_ai(brands):
    slim = [{k: b.get(k) for k in ["name", "isOurs", "platform", "salePrice", "coupon", "shipping", "gift",
                                    "bundle", "reviews", "rating", "heroMessage", "structure", "usp", "trust",
                                    "barriers", "complaints", "scores"]} | {"tools": list(b["tech"]["tools"].keys())}
            for b in brands if not b.get("error")]
    prompt = (
        "너는 한국 이커머스 광고 대행사의 퍼포먼스 마케터다. 내 광고주는 유입 대비 구매 전환이 낮다. "
        "아래는 내 광고주(isOurs=true)와 경쟁사의 상세페이지·오퍼·추적툴 분석 결과다.\n"
        "1) 광고주가 구매가 안 나오는 핵심 원인 3가지를 경쟁사와 비교해 구체적으로 써라(한 문장씩).\n"
        "2) 개선 액션 5~7개를 우선순위(1=즉시,2=이번 달,3=중장기)로 제시해라. 각 액션에 참고할 경쟁사 사례를 붙여라.\n"
        "3) 상품 카테고리를 한 단어로 써라.\n\n"
        f"{json.dumps(slim, ensure_ascii=False)}\n\n"
        'JSON만 답해라: {"category":"", "summary":["","",""], "actions":[{"priority":1,"area":"","issue":"",'
        '"benchmark":"","action":"","effort":"낮음|보통|높음","impact":"높음|보통|낮음"}]}')
    return claude([{"type": "text", "text": prompt}], max_tokens=3000)


def to_num(v, kind):
    if v is None or isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        return kind(v)
    m = re.search(r"[\d.]+", str(v).replace(",", ""))
    return kind(float(m.group(0))) if m else None


# ---------------------------------------------------------------- 메인
EMPTY_SCORES = {c["key"]: 0 for c in CATALOG["criteria"]}


def build_brand(t, idx, raw=None, err=None):
    b = {"id": "ours" if t["type"] == "ours" else f"c{idx}", "name": t["name"], "isOurs": t["type"] == "ours",
         "url": t["url"], "platform": t.get("platform") or "", "product": "", "listPrice": None, "salePrice": None,
         "coupon": "확인 불가", "shipping": "확인 불가", "gift": "확인 불가", "bundle": "확인 불가",
         "reviews": None, "rating": None, "photoReviewPct": None, "heroMessage": "", "structure": [],
         "length": "", "video": False, "gif": False, "usp": [], "trust": [], "barriers": [], "praise": [],
         "complaints": [], "scores": dict(EMPTY_SCORES),
         "tech": {"platform": "확인 불가", "hosting": "확인 불가", "cdn": "", "tools": {}, "seo": {}, "notes": []}}
    if err:
        b["error"] = err
        b["tech"]["notes"] = [f"페이지 수집 실패: {err}"]
        return b
    blob = raw["html"] + "\n" + "\n".join(raw["requests"])
    plat = detect_platform(t["url"], blob)
    tools = detect_tools(raw["html"], raw["requests"], plat["name"])
    info = raw["info"]
    b["tech"] = {"platform": plat["name"], "hosting": plat["hosting"],
                 "cdn": top_cdns(raw["requests"], urlparse(t["url"]).netloc),
                 "tools": tools, "seo": detect_seo(info), "notes": []}
    b["platform"] = t.get("platform") or plat["name"]
    b["video"] = info.get("videos", 0) > 0
    b["gif"] = info.get("gifs", 0) > 0
    b["product"] = info.get("ogTitle") or info.get("title", "")
    b["salePrice"] = price_from_meta(info)
    h = info.get("height", 0)
    b["length"] = "짧음" if h < 6000 else ("보통" if h < 15000 else "김")
    if plat["name"] in ("네이버 스마트스토어", "쿠팡", "올리브영", "무신사", "29CM"):
        b["tech"]["notes"].append(f"{plat['name']}는 판매자가 외부 픽셀(메타·GA4 등)을 직접 설치할 수 없음")
    if not any(k in tools for k in ("metaPixel", "ga4", "gtm")) and plat["name"] not in ("네이버 스마트스토어", "쿠팡"):
        b["tech"]["notes"].append("메타 픽셀·GA4·GTM이 모두 탐지되지 않음 — 광고 전환 데이터가 쌓이지 않을 가능성")
    return b


def main():
    if not TARGETS or not any(t["type"] == "ours" for t in TARGETS):
        sys.exit("targets.json 에 내 광고주(type=ours)가 없습니다.")
    order = sorted(TARGETS, key=lambda t: 0 if t["type"] == "ours" else 1)
    brands = []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--disable-blink-features=AutomationControlled"])
        for i, t in enumerate(order):
            log(f"{i+1}/{len(order)} {t['name']} {t['url']}")
            ctx = browser.new_context(user_agent=UA, viewport={"width": 430, "height": 932},
                                      device_scale_factor=1, locale="ko-KR", is_mobile=True, has_touch=True)
            page = ctx.new_page()
            try:
                raw = collect(page, t["url"])
                if raw["status"] >= 400 or len(raw["info"].get("text") or "") < 50:
                    raise RuntimeError(f"접속 차단 또는 빈 페이지 (HTTP {raw['status']})")
                b = build_brand(t, i, raw)
                if API_KEY:
                    ai = analyze_brand_ai(t, raw, b["tech"])
                    if ai:
                        notes = ai.pop("techNotes", []) or []
                        for k, v in ai.items():
                            if v not in (None, "", []) or k not in b:
                                b[k] = v
                        b["tech"]["notes"] += notes
                        for k in ("listPrice", "salePrice", "reviews", "photoReviewPct"):
                            b[k] = to_num(b.get(k), int)
                        b["rating"] = to_num(b.get("rating"), float)
                        b["scores"] = {c["key"]: int((ai.get("scores") or {}).get(c["key"]) or 0)
                                       for c in CATALOG["criteria"]}
            except Exception as e:
                log("  실패:", e)
                b = build_brand(t, i, err=(str(e).splitlines() or ["알 수 없는 오류"])[0][:160])
            finally:
                ctx.close()
            brands.append(b)
        browser.close()

    summary, actions, category = [], [], ""
    if API_KEY and any(not b.get("error") for b in brands):
        s = analyze_summary_ai(brands) or {}
        summary, actions, category = s.get("summary", []), s.get("actions", []), s.get("category", "")
    if not API_KEY:
        summary = ["AI 분석 키(ANTHROPIC_API_KEY)가 없어 호스팅·추적툴·SEO만 분석했습니다. 상세페이지·오퍼·리뷰 분석은 키 등록 후 다시 실행하세요."]

    ours = next(b for b in brands if b["isOurs"])
    data = {
        "meta": {"title": "경쟁사 상세페이지 분석", "category": category or ours["name"],
                 "updated": datetime.datetime.now(KST).strftime("%Y-%m-%d %H:%M"), "isSample": False,
                 "aiAnalyzed": bool(API_KEY), "problem": "유입 대비 구매 전환이 낮음", "runId": RUN_ID},
        "criteria": CATALOG["criteria"],
        "techCatalog": [{"cat": c["cat"], "items": [{k: i[k] for k in ("key", "name", "hint")} for i in c["items"]]}
                        for c in CATALOG["techCatalog"]],
        "brands": brands, "summary": summary, "actions": actions,
    }
    with open(os.path.join(ROOT, "data.js"), "w", encoding="utf-8") as f:
        f.write("// 자동 생성 파일 — '분석 시작' 버튼(GitHub Actions)이 덮어씁니다.\n")
        f.write("window.DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")
    log("완료:", len(brands), "개 브랜드,", sum(1 for b in brands if b.get("error")), "개 실패")


if __name__ == "__main__":
    main()
