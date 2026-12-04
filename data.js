// =============================================================
// 경쟁사 분석 데이터
// URL을 받아 상세페이지를 분석한 결과를 이 파일에 채워 넣습니다.
// isSample: true 인 동안은 대시보드 상단에 '예시 데이터' 표시가 뜹니다.
// 점수(scores)는 1~5점, 기준은 대시보드 '분석 기준' 탭 참고
// =============================================================
window.DATA = {
  meta: {
    title: "경쟁사 상세페이지 분석",
    category: "카테고리명",
    updated: "2026-12-04",
    isSample: true,
    problem: "유입 대비 구매 전환이 낮음"
  },

  // 점수 항목 (순서 = 레이더·점수표 순서)
  criteria: [
    { key: "price",     label: "가격 경쟁력",   desc: "실구매가가 경쟁 평균보다 낮을수록 높은 점수" },
    { key: "offer",     label: "오퍼·혜택",     desc: "쿠폰·사은품·무료배송·묶음 구성 등 지금 사야 할 이유" },
    { key: "firstView", label: "첫 화면",       desc: "스크롤 전 3초 안에 '무엇이 좋은지' 전달되는지" },
    { key: "usp",       label: "USP 명확성",    desc: "경쟁사와 다른 점이 한 문장으로 정리되는지" },
    { key: "trust",     label: "신뢰 요소",     desc: "인증·수상·판매량·언론·전문가 등 근거" },
    { key: "review",    label: "리뷰 파워",     desc: "리뷰 수·평점·포토리뷰 비중·상단 노출" },
    { key: "visual",    label: "비주얼·연출",   desc: "제품 사진·GIF·영상 품질, 사용 장면 연출" },
    { key: "ease",      label: "구매 편의",     desc: "옵션 단순함·배송 안내·교환/환불 안내의 명확성" }
  ],

  // 소스코드에서 찾는 툴 목록 (사이트·추적 탭의 행 순서)
  // key는 brands[].tech.tools 의 key와 같아야 함
  techCatalog: [
    { cat: "광고 전환추적", items: [
      { key: "metaPixel",   name: "Meta 픽셀",            hint: "fbq(, connect.facebook.net/.../fbevents.js" },
      { key: "metaCapi",    name: "Meta 전환 API(CAPI)",  hint: "서버 연동이라 소스에 직접 안 보임 — 카페24 앱/파트너 연동 흔적으로 추정" },
      { key: "naverWcs",    name: "네이버 전환추적(wcs)", hint: "wcs.naver.net/wcslog.js, wcs_add, wcs_do" },
      { key: "kakaoPixel",  name: "카카오 픽셀",          hint: "t1.daumcdn.net/kas/static/kp.js, kakaoPixel(" },
      { key: "googleAds",   name: "구글 애즈 전환",       hint: "gtag config AW-XXXXXXX" },
      { key: "tiktokPixel", name: "틱톡 픽셀",            hint: "analytics.tiktok.com, ttq.load" },
      { key: "criteo",      name: "크리테오",             hint: "static.criteo.net" },
      { key: "mobon",       name: "모비온(인라이플)",     hint: "mobon.net, enliple" },
      { key: "dable",       name: "데이블",               hint: "static.dable.io" }
    ]},
    { cat: "웹 분석", items: [
      { key: "ga4",        name: "GA4",                  hint: "gtag config G-XXXXXXX" },
      { key: "gtm",        name: "구글 태그 매니저",     hint: "googletagmanager.com/gtm.js?id=GTM-" },
      { key: "clarity",    name: "MS Clarity",           hint: "clarity.ms/tag" },
      { key: "hotjar",     name: "Hotjar",               hint: "static.hotjar.com" },
      { key: "beusable",   name: "뷰저블",               hint: "beusable.net" },
      { key: "acecounter", name: "에이스카운터",         hint: "acecounter.com" },
      { key: "bigin",      name: "빅인(Bigin)",          hint: "bigin.io" }
    ]},
    { cat: "리뷰·CRM·상담", items: [
      { key: "crema",      name: "크리마 리뷰",          hint: "crema.me" },
      { key: "vreview",    name: "브이리뷰",             hint: "vreview.tv" },
      { key: "alphareview",name: "알파리뷰",             hint: "alph.kr" },
      { key: "channeltalk",name: "채널톡",               hint: "cdn.channel.io" },
      { key: "groobee",    name: "그루비",               hint: "groobee.net" },
      { key: "kakaoSync",  name: "카카오 싱크·채널",     hint: "developers.kakao.com/sdk, Kakao.init" }
    ]},
    { cat: "간편결제", items: [
      { key: "naverPay",   name: "네이버페이",           hint: "pay.naver.com 버튼 스크립트" },
      { key: "kakaoPay",   name: "카카오페이",           hint: "kakaopay" },
      { key: "tossPay",    name: "토스페이",             hint: "toss" }
    ]}
  ],

  brands: [
    {
      id: "ours", name: "우리 브랜드", isOurs: true,
      url: "https://example.com/ours", platform: "스마트스토어",
      product: "대표 상품명",
      listPrice: 39000, salePrice: 32900, coupon: "없음",
      shipping: "3,000원 (5만원 이상 무료)", gift: "없음", bundle: "단품만",
      reviews: 312, rating: 4.6, photoReviewPct: 18,
      heroMessage: "프리미엄 소재로 만든 OO",
      structure: ["브랜드 소개", "제품 사진", "소재 설명", "사이즈표", "배송·교환 안내"],
      length: "보통", video: false, gif: false,
      usp: ["프리미엄 소재"],
      trust: ["KC 인증"],
      barriers: ["쿠폰·혜택이 없어 '지금 살 이유'가 약함", "첫 화면이 브랜드 소개라 제품 장점이 늦게 나옴", "리뷰가 페이지 하단에만 노출"],
      praise: ["마감이 좋아요", "배송 빨라요"],
      complaints: ["사진과 색감이 달라요", "가격 대비 평범"],
      tech: {
        platform: "네이버 스마트스토어", hosting: "네이버 (자체 인프라)", cdn: "shop-phinf.pstatic.net",
        tools: { naverWcs: "스마트스토어 기본", naverPay: true },
        seo: { title: "대표 상품명 : 우리 브랜드", desc: false, og: true, schema: false, viewport: true },
        notes: ["스마트스토어는 외부 픽셀(메타·GA4) 직접 설치 불가 — 메타 광고 성과가 광고관리자에 잡히지 않음", "메타 광고 시 공유 항목(협력광고) 또는 자사몰 랜딩 필요"]
      },
      scores: { price: 3, offer: 1, firstView: 2, usp: 2, trust: 2, review: 3, visual: 3, ease: 4 }
    },
    {
      id: "a", name: "경쟁사 A", isOurs: false,
      url: "https://example.com/a", platform: "자사몰",
      product: "대표 상품명",
      listPrice: 45000, salePrice: 29900, coupon: "첫구매 3,000원",
      shipping: "무료", gift: "파우치 증정", bundle: "1+1 옵션",
      reviews: 4820, rating: 4.8, photoReviewPct: 41,
      heroMessage: "누적 10만 개 판매, 재구매율 1위",
      structure: ["혜택 배너", "판매량·수상", "고객 고민 제기", "해결 포인트 3가지", "비포/애프터", "리뷰 모음", "비교표", "FAQ", "배송 안내"],
      length: "김", video: true, gif: true,
      usp: ["재구매율 1위", "3중 기능", "1+1 구성"],
      trust: ["누적 판매 10만", "올리브영 어워즈", "시험성적서"],
      barriers: ["옵션이 많아 선택이 다소 복잡"],
      praise: ["효과 바로 느껴져요", "1+1이라 가성비"],
      complaints: ["배송이 조금 느림"],
      tech: {
        platform: "카페24", hosting: "카페24 쇼핑몰 호스팅", cdn: "cafe24img.com · ecimg.cafe24img.com",
        tools: { metaPixel: "1023xxxxxxxx", metaCapi: "카페24 페이스북 채널 앱 연동 흔적", naverWcs: "s_xxxxxxxx", kakaoPixel: "8812xxxxxxxx", googleAds: "AW-10xxxxxxx", ga4: "G-XXXXXXX", gtm: "GTM-XXXXXX", criteo: true, mobon: true, clarity: true, crema: true, channeltalk: true, kakaoSync: true, naverPay: true, kakaoPay: true, tossPay: true },
        seo: { title: "누적 10만 개 판매 | 경쟁사 A 공식몰", desc: true, og: true, schema: true, viewport: true },
        notes: ["광고 매체 6곳 전환추적 + 리타겟팅(크리테오·모비온)까지 갖춤", "크리마 리뷰 위젯을 상세 중간에 삽입"]
      },
      scores: { price: 5, offer: 5, firstView: 5, usp: 5, trust: 5, review: 5, visual: 4, ease: 3 }
    },
    {
      id: "b", name: "경쟁사 B", isOurs: false,
      url: "https://example.com/b", platform: "스마트스토어",
      product: "대표 상품명",
      listPrice: 38000, salePrice: 34200, coupon: "알림받기 2,000원",
      shipping: "무료", gift: "없음", bundle: "2개 세트 10%",
      reviews: 1290, rating: 4.7, photoReviewPct: 33,
      heroMessage: "피부과 테스트 완료, 민감해도 OK",
      structure: ["핵심 문구", "인증 배지", "성분 설명", "사용법 GIF", "리뷰 하이라이트", "배송 안내"],
      length: "보통", video: false, gif: true,
      usp: ["저자극 테스트 완료", "세트 할인"],
      trust: ["피부과 테스트", "더마 인증"],
      barriers: ["가격이 경쟁사 중 높은 편"],
      praise: ["순해요", "향이 좋아요"],
      complaints: ["용량이 적어요"],
      tech: {
        platform: "네이버 스마트스토어", hosting: "네이버 (자체 인프라)", cdn: "shop-phinf.pstatic.net",
        tools: { naverWcs: "스마트스토어 기본", naverPay: true },
        seo: { title: "대표 상품명 : 경쟁사 B", desc: true, og: true, schema: false, viewport: true },
        notes: ["별도 자사몰(아임웹) 운영 — 메타 광고는 자사몰로 보내는 것으로 추정"]
      },
      scores: { price: 3, offer: 3, firstView: 4, usp: 4, trust: 4, review: 4, visual: 3, ease: 4 }
    },
    {
      id: "c", name: "경쟁사 C", isOurs: false,
      url: "https://example.com/c", platform: "쿠팡",
      product: "대표 상품명",
      listPrice: 33000, salePrice: 27900, coupon: "없음",
      shipping: "로켓배송 무료", gift: "없음", bundle: "단품만",
      reviews: 2650, rating: 4.4, photoReviewPct: 22,
      heroMessage: "가성비 끝판왕, 내일 도착",
      structure: ["가격 강조", "제품 사진", "스펙표", "배송 안내"],
      length: "짧음", video: false, gif: false,
      usp: ["최저가", "빠른 배송"],
      trust: ["로켓배송"],
      barriers: ["상세 설명이 부족해 품질 신뢰가 약함"],
      praise: ["싸고 빨라요"],
      complaints: ["마감이 아쉬움", "금방 닳아요"],
      tech: {
        platform: "쿠팡", hosting: "쿠팡 (자체 인프라)", cdn: "thumbnail.coupangcdn.com",
        tools: {},
        seo: { title: "대표 상품명 - 쿠팡!", desc: true, og: true, schema: true, viewport: true },
        notes: ["쿠팡은 판매자 픽셀 설치 불가 — 쿠팡 광고 위주로 운영"]
      },
      scores: { price: 5, offer: 3, firstView: 3, usp: 3, trust: 2, review: 4, visual: 2, ease: 5 }
    }
  ],

  // 핵심 진단 (요약 탭 상단)
  summary: [
    "경쟁사 3곳 모두 첫 화면에 '혜택'이나 '판매량 숫자'를 걸었고, 우리만 브랜드 소개로 시작함",
    "우리 실구매가는 경쟁 평균보다 높은데 쿠폰·사은품·묶음 구성이 하나도 없음",
    "리뷰 수가 경쟁 평균의 1/10 수준이고, 그마저 페이지 하단에만 노출됨"
  ],

  // 개선 액션 (priority: 1=즉시, 2=이번 달, 3=중장기 / effort: 낮음·보통·높음)
  actions: [
    { priority: 1, area: "첫 화면", issue: "브랜드 소개로 시작해 장점 전달이 늦음", benchmark: "경쟁사 A: '누적 10만 개 판매' + 혜택 배너", action: "첫 화면을 [핵심 혜택 + 숫자 근거 + 대표 리뷰 1줄]로 교체", effort: "낮음", impact: "높음" },
    { priority: 1, area: "오퍼", issue: "지금 사야 할 이유가 없음", benchmark: "경쟁사 A 첫구매 쿠폰·1+1, B 알림받기 쿠폰", action: "첫구매·알림받기 쿠폰 개설, 2개 세트 할인 옵션 추가", effort: "낮음", impact: "높음" },
    { priority: 1, area: "전환추적", issue: "스마트스토어라 메타 픽셀·GA4가 없어 광고 최적화 데이터가 안 쌓임", benchmark: "경쟁사 A: 카페24 + 메타 픽셀·CAPI·GA4·GTM", action: "메타는 협력광고(공유 항목 구매) 세팅, 장기적으로 자사몰 랜딩 + 픽셀·CAPI 구축", effort: "보통", impact: "높음" },
    { priority: 2, area: "리뷰", issue: "리뷰가 하단에만 있고 포토리뷰 비중 낮음", benchmark: "경쟁사 A: 중간에 리뷰 모음 섹션", action: "상세 중간에 베스트 포토리뷰 섹션 삽입, 포토리뷰 적립금 상향", effort: "보통", impact: "높음" },
    { priority: 2, area: "신뢰", issue: "근거가 KC 인증뿐", benchmark: "경쟁사 B: 테스트·인증 배지를 첫 화면 바로 아래 배치", action: "시험성적서·판매량·언론 노출 등 근거를 배지로 정리", effort: "보통", impact: "보통" },
    { priority: 3, area: "비주얼", issue: "사용 장면·영상 없음", benchmark: "경쟁사 A: 사용 영상 + 비포/애프터", action: "사용 장면 GIF 2~3개, 15초 숏폼 영상 제작", effort: "높음", impact: "보통" }
  ]
};
