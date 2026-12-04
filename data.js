// 분석 결과 — Claude가 크롬으로 직접 확인해 작성 (2026-12-04)
window.DATA = {
  "meta": {
    "title": "경쟁사 상세페이지 분석",
    "category": "매트리스·숙면 · 바르누이 vs 나비엔하우스",
    "updated": "2026-12-04 13:50",
    "isSample": false,
    "aiAnalyzed": true,
    "problem": "유입 대비 구매 전환이 낮음",
    "runId": "manual-20261204"
  },
  "criteria": [
    {
      "key": "price",
      "label": "가격 경쟁력",
      "desc": "실구매가가 경쟁 평균보다 낮을수록 높은 점수"
    },
    {
      "key": "offer",
      "label": "오퍼·혜택",
      "desc": "쿠폰·사은품·무료배송·묶음 구성 등 지금 사야 할 이유"
    },
    {
      "key": "firstView",
      "label": "첫 화면",
      "desc": "스크롤 전 3초 안에 '무엇이 좋은지' 전달되는지"
    },
    {
      "key": "usp",
      "label": "USP 명확성",
      "desc": "경쟁사와 다른 점이 한 문장으로 정리되는지"
    },
    {
      "key": "trust",
      "label": "신뢰 요소",
      "desc": "인증·수상·판매량·언론·전문가 등 근거"
    },
    {
      "key": "review",
      "label": "리뷰 파워",
      "desc": "리뷰 수·평점·포토리뷰 비중·상단 노출"
    },
    {
      "key": "visual",
      "label": "비주얼·연출",
      "desc": "제품 사진·GIF·영상 품질, 사용 장면 연출"
    },
    {
      "key": "ease",
      "label": "구매 편의",
      "desc": "옵션 단순함·배송 안내·교환/환불 안내의 명확성"
    }
  ],
  "techCatalog": [
    {
      "cat": "광고 전환추적",
      "items": [
        {
          "key": "metaPixel",
          "name": "Meta 픽셀",
          "hint": "fbq(, connect.facebook.net/.../fbevents.js"
        },
        {
          "key": "metaCapi",
          "name": "Meta 전환 API(CAPI)",
          "hint": "서버 연동이라 소스에 직접 안 보임 — 카페24 앱/파트너 연동 흔적으로 추정"
        },
        {
          "key": "naverWcs",
          "name": "네이버 전환추적(wcs)",
          "hint": "wcs.naver.net/wcslog.js, wcs_add, wcs_do"
        },
        {
          "key": "kakaoPixel",
          "name": "카카오 픽셀",
          "hint": "t1.daumcdn.net/kas/static/kp.js, kakaoPixel("
        },
        {
          "key": "googleAds",
          "name": "구글 애즈 전환",
          "hint": "gtag config AW-XXXXXXX"
        },
        {
          "key": "tiktokPixel",
          "name": "틱톡 픽셀",
          "hint": "analytics.tiktok.com, ttq.load"
        },
        {
          "key": "criteo",
          "name": "크리테오",
          "hint": "static.criteo.net"
        },
        {
          "key": "mobon",
          "name": "모비온(인라이플)",
          "hint": "mobon.net, enliple"
        },
        {
          "key": "dable",
          "name": "데이블",
          "hint": "static.dable.io"
        }
      ]
    },
    {
      "cat": "웹 분석",
      "items": [
        {
          "key": "ga4",
          "name": "GA4",
          "hint": "gtag config G-XXXXXXX"
        },
        {
          "key": "gtm",
          "name": "구글 태그 매니저",
          "hint": "googletagmanager.com/gtm.js?id=GTM-"
        },
        {
          "key": "clarity",
          "name": "MS Clarity",
          "hint": "clarity.ms/tag"
        },
        {
          "key": "hotjar",
          "name": "Hotjar",
          "hint": "static.hotjar.com"
        },
        {
          "key": "beusable",
          "name": "뷰저블",
          "hint": "beusable.net"
        },
        {
          "key": "acecounter",
          "name": "에이스카운터",
          "hint": "acecounter.com"
        },
        {
          "key": "bigin",
          "name": "빅인(Bigin)",
          "hint": "bigin.io"
        }
      ]
    },
    {
      "cat": "리뷰·CRM·상담",
      "items": [
        {
          "key": "crema",
          "name": "크리마 리뷰",
          "hint": "crema.me"
        },
        {
          "key": "vreview",
          "name": "브이리뷰",
          "hint": "vreview.tv"
        },
        {
          "key": "alphareview",
          "name": "알파리뷰",
          "hint": "alph.kr"
        },
        {
          "key": "channeltalk",
          "name": "채널톡",
          "hint": "cdn.channel.io"
        },
        {
          "key": "groobee",
          "name": "그루비",
          "hint": "groobee.net"
        },
        {
          "key": "kakaoSync",
          "name": "카카오 싱크·채널",
          "hint": "developers.kakao.com/sdk, Kakao.init"
        }
      ]
    },
    {
      "cat": "간편결제",
      "items": [
        {
          "key": "naverPay",
          "name": "네이버페이",
          "hint": "pay.naver.com 버튼 스크립트"
        },
        {
          "key": "kakaoPay",
          "name": "카카오페이",
          "hint": "kakaopay"
        },
        {
          "key": "tossPay",
          "name": "토스페이",
          "hint": "toss"
        }
      ]
    }
  ],
  "brands": [
    {
      "id": "ours",
      "name": "바르누이",
      "isOurs": true,
      "url": "https://barnui.com/",
      "pageUrl": "https://barnui.com/product/detail.html?product_no=23",
      "platform": "자사몰",
      "product": "화이트라벨 매트리스 · 슈퍼싱글 기준 (싱글 297,000원)",
      "listPrice": 738000,
      "salePrice": 399000,
      "coupon": "카카오톡 채널 추가 5,000원",
      "shipping": "상세 이미지 내 안내(텍스트 미노출)",
      "gift": "없음",
      "bundle": "프레임·파운데이션 추가구성 5종",
      "reviews": 9581,
      "rating": null,
      "photoReviewPct": null,
      "heroMessage": "아침이 달라지는 편안함 (썸네일) → 상세는 척추전문의 영상으로 시작",
      "structure": [
        "척추전문의 인터뷰 영상",
        "3ZONE 설계",
        "프로야구 선수 후기",
        "누적 판매 3만·리뷰 9,500+·만족도 99.6%",
        "고객 후기",
        "연말 감사제 사이즈별 가격표",
        "카카오 채널 쿠폰",
        "공식 판매처 안내",
        "제품 소개",
        "불편함의 원인(푹신 vs 단단)",
        "포켓스프링",
        "소재·레이어",
        "생산·포장 공정",
        "라인업 비교"
      ],
      "length": "김",
      "video": true,
      "gif": true,
      "usp": [
        "척추전문의가 설계",
        "허리 중심 3ZONE",
        "연말 최대 46%"
      ],
      "trust": [
        "누적 판매 30,000+",
        "누적 리뷰 9,500+",
        "고객 만족도 99.6%",
        "프로야구 선수 사용 후기",
        "공식 판매처 인증"
      ],
      "barriers": [
        "옵션 금액이 정가 기준 차액(SS +189,000원)으로 표기되고, 선택하면 상품 줄에 정가 739,000원이 떠서 실제 결제가 399,000원과 숫자가 엇갈림",
        "대표가 297,000원은 싱글 기준 — 많이 사는 SS·퀸은 39~49만원대라 체감 가격 차이 큼",
        "상세페이지 약 7천px 지점까지 브랜드·후기·이벤트가 이어져 실제 제품 소개가 늦게 나옴",
        "구매 영역에 추가구성상품 5종이 길게 붙어 옵션 선택이 복잡해 보임"
      ],
      "praise": [
        "허리 아픈 가족이 편하다고 만족",
        "의사가 설계해서 신뢰",
        "가격이 합리적"
      ],
      "complaints": [
        "상세 내 후기 카드 기준으로는 확인되지 않음 (리뷰 게시판 개별 확인 필요)"
      ],
      "scores": {
        "price": 3,
        "offer": 4,
        "firstView": 2,
        "usp": 4,
        "trust": 5,
        "review": 5,
        "visual": 4,
        "ease": 2
      },
      "tech": {
        "platform": "카페24",
        "hosting": "카페24 쇼핑몰 호스팅",
        "cdn": "cafe24.poxo.com · img.echosting.cafe24.com",
        "tools": {
          "metaPixel": "800396127109765",
          "naverWcs": "s_274085e64df9",
          "kakaoPixel": "1399099269761317812",
          "googleAds": "AW-374372736",
          "ga4": "G-LS3T3T0Q8L, G-YFFTYEZ6JS",
          "gtm": "GTM-NGRTRSCV",
          "alphareview": "alphwidget (알파 위젯)",
          "kakaoSync": "킵그로우(keepgrow) 연동",
          "naverPay": true
        },
        "seo": {
          "title": "바르누이 | 척추전문의 설계 허리가 편안한 매트리스",
          "desc": true,
          "og": true,
          "schema": false,
          "viewport": false
        },
        "notes": [
          "메타 전환 API(CAPI) 흔적 없음 — 픽셀만으로는 iOS·광고차단 환경 전환이 누락돼 메타 학습 데이터가 부족해질 수 있음",
          "GA4 측정 ID가 2개(G-LS3T3T0Q8L, G-YFFTYEZ6JS) 설치 — 같은 속성이면 세션·구매가 중복 집계될 수 있어 확인 필요",
          "상세 이미지 alt 텍스트가 '화장품 상품 이미지' 등 템플릿 문구 그대로 — 검색엔진이 매트리스 페이지로 인식하기 어려움",
          "상세가 전부 이미지라 페이지 텍스트에 배송·반품 안내가 없음, 검색 노출용 텍스트도 거의 없음",
          "상품 구조화 데이터(Product) 미확인 — Organization·WebSite만 있음",
          "PC 페이지에 viewport 메타 없음 (카페24 모바일 스킨 별도 운영으로 추정)",
          "분석 상품: 화이트라벨 매트리스 (product_no=23)"
        ]
      }
    },
    {
      "id": "c1",
      "name": "나비엔하우스",
      "isOurs": false,
      "url": "https://www.navienhouse.com/",
      "pageUrl": "https://www.navienhouse.com/products/G2000040390",
      "platform": "자사몰",
      "product": "나비엔 숙면매트 온수 (슬림, AI) EMW723",
      "listPrice": 540000,
      "salePrice": 429000,
      "coupon": "라이브할인 -111,000원 · 겨울잠 챌린지 5% 쿠폰",
      "shipping": "무료배송 (제주·도서산간 포함)",
      "gift": "26년 최신상 구매 시 상품권 증정",
      "bundle": "패키지 구성 별도 + 월 0원 구독",
      "reviews": 95,
      "rating": 4.9,
      "photoReviewPct": null,
      "heroMessage": "분명히 잤는데… 왜 아침은 여전히 무거울까요?",
      "structure": [
        "구매 박스(최대혜택가·구독 0원)",
        "숏폼 영상 4종",
        "고객 고민 제기",
        "원인 설명(몸이 느끼는 온도)",
        "제품 소개",
        "핵심 기능 4가지",
        "굿슬립 골드마크 인증",
        "수면 효율 변화",
        "고객 후기",
        "상세 스펙"
      ],
      "length": "김",
      "video": true,
      "gif": false,
      "usp": [
        "AI 숙면 솔루션",
        "둘이 자도 각자의 온도",
        "1mm 슬림매트",
        "월 0원 구독"
      ],
      "trust": [
        "경동나비엔 브랜드",
        "굿슬립 골드마크 업계 최초",
        "평점 4.9"
      ],
      "barriers": [
        "리뷰 95건으로 수가 적음",
        "구독·구매·패키지 선택지가 많아 비교가 필요"
      ],
      "praise": [
        "온도 조절돼서 새벽에 안 깸",
        "가볍고 슬림해 설치 편함",
        "디자인이 깔끔"
      ],
      "complaints": [
        "상세 내 후기 기준으로는 확인되지 않음"
      ],
      "scores": {
        "price": 3,
        "offer": 4,
        "firstView": 4,
        "usp": 4,
        "trust": 4,
        "review": 3,
        "visual": 4,
        "ease": 5
      },
      "tech": {
        "platform": "자체 구축 (Next.js)",
        "hosting": "경동나비엔 자체 인프라",
        "cdn": "static.navienhouse.com",
        "tools": {
          "metaPixel": "1085911724874164, 1456878255843116, 980668595059528",
          "metaCapi": "추정: Meta CAPI 파라미터 빌더 스크립트 로드",
          "naverWcs": "s_67f685807e4",
          "kakaoPixel": "8352864051281022963 외 3개",
          "googleAds": "AW-16991392211 외 4개",
          "criteo": true,
          "ga4": "G-6JDZ7EF52M",
          "gtm": "GTM-M8PN7MNM",
          "beusable": true
        },
        "seo": {
          "title": "나비엔 숙면매트 온수 (슬림, AI) EMW723",
          "desc": true,
          "og": true,
          "schema": true,
          "viewport": true
        },
        "notes": [
          "목록 외 추가 탐지: 당근 광고 전환 픽셀, 타불라(Taboola), 샵라이브(라이브커머스), onetag",
          "메타 CAPI 파라미터 빌더 + 크리테오 + 당근·타불라까지 리타겟팅·전환 데이터 수집이 촘촘함",
          "상세페이지가 이미지가 아닌 텍스트(HTML) — 검색 노출과 접근성에 유리",
          "구매 박스가 오른쪽에 고정돼 스크롤 중에도 바로 구매 가능",
          "분석 상품: 숙면매트 온수 EMW723 (온수매트 — 매트리스와 제품군은 다르지만 '숙면' 수요를 두고 경쟁)"
        ]
      }
    }
  ],
  "summary": [
    "옵션 금액이 정가 기준(슈퍼싱글 +189,000원)으로 표기되고, 선택하면 상품 줄에 정가 739,000원이 떠요. 상세의 사이즈별 가격표(399,000원)와 숫자가 세 번 달라져 구매 직전 이탈을 만들 수 있어요. 나비엔은 '최대혜택가 429,000원' 하나만 보여줘요.",
    "상세페이지 앞부분 약 7천px이 전문의 영상·야구선수·판매량·후기·이벤트로 채워져, 광고로 들어온 사람이 '이 매트리스가 뭔지'를 한참 뒤에야 봐요. 나비엔은 고민 제기 → 원인 → 제품 순으로 바로 이어져요.",
    "신뢰 근거(리뷰 9,581건·누적 판매 3만)는 경쟁사보다 훨씬 강한데, 메타 CAPI가 없고 GA4가 2개 설치돼 광고 최적화 데이터의 질이 떨어질 수 있어요. 나비엔은 CAPI·크리테오·당근·타불라까지 전환 데이터를 촘촘히 모아요."
  ],
  "actions": [
    {
      "priority": 1,
      "area": "가격 표기",
      "issue": "옵션명이 정가 기준 차액, 선택 시 정가 739,000원 노출 → 결제가 399,000원과 불일치",
      "benchmark": "나비엔: 최대혜택가 하나만 크게 노출",
      "action": "카페24 옵션명을 '슈퍼싱글(SS) 399,000원'처럼 할인가로 바꾸고, 옵션 추가금액도 할인가 기준으로 재설정",
      "effort": "낮음",
      "impact": "높음"
    },
    {
      "priority": 1,
      "area": "첫 화면",
      "issue": "제품 소개가 상세 약 7천px 뒤에 등장",
      "benchmark": "나비엔: 고민 제기 → 원인 → 제품을 첫 화면 안에서 연결",
      "action": "상세 맨 위에 [사이즈별 혜택가표 + 핵심 3줄(척추전문의·3ZONE·리뷰 9,500+)]을 두고, 야구선수·이벤트 섹션은 아래로 이동",
      "effort": "낮음",
      "impact": "높음"
    },
    {
      "priority": 1,
      "area": "광고↔랜딩 일치",
      "issue": "광고 소재는 'S 기준 29만원대', 실제 많이 사는 SS·퀸은 39~49만원대",
      "benchmark": "나비엔: 광고·목록·상세 가격 동일",
      "action": "광고 소재에 SS 가격을 함께 표기하거나, 랜딩 첫 화면에 사이즈별 가격을 바로 보여주기",
      "effort": "낮음",
      "impact": "높음"
    },
    {
      "priority": 2,
      "area": "전환추적",
      "issue": "메타 CAPI 미적용, GA4 측정 ID 2개 중복",
      "benchmark": "나비엔: CAPI 파라미터 빌더 + 픽셀 3개 + 크리테오·당근·타불라",
      "action": "카페24 메타 채널(전환 API) 연동, GA4 중복 ID 정리 후 구매 이벤트 검증",
      "effort": "보통",
      "impact": "높음"
    },
    {
      "priority": 2,
      "area": "구매 편의",
      "issue": "추가구성상품 5종이 구매 영역을 길게 차지",
      "benchmark": "나비엔: 오른쪽 고정 구매 박스에 옵션·장바구니·구매만",
      "action": "추가구성상품은 접어두거나 '함께 사면 좋은 상품'으로 하단 이동",
      "effort": "낮음",
      "impact": "보통"
    },
    {
      "priority": 2,
      "area": "리뷰",
      "issue": "리뷰 9,581건이 강점인데 평점·포토리뷰가 상단에 안 보임",
      "benchmark": "나비엔: 상품명 바로 아래 평점 4.9(95건) 노출",
      "action": "상품명 아래 평점·리뷰 수, 상세 상단에 체형·사이즈별 베스트 포토리뷰 위젯 배치",
      "effort": "보통",
      "impact": "보통"
    },
    {
      "priority": 3,
      "area": "SEO",
      "issue": "상세 이미지 alt가 '화장품 상품 이미지' 템플릿 문구, 텍스트 정보 거의 없음",
      "benchmark": "나비엔: 텍스트형 상세 + Product 구조화 데이터",
      "action": "이미지 alt를 매트리스 설명으로 수정, 핵심 정보(사이즈·배송·반품) 텍스트로 추가, Product 구조화 데이터 적용",
      "effort": "보통",
      "impact": "보통"
    }
  ]
};
