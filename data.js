// 분석 결과 — Claude가 크롬으로 직접 확인해 작성 (2026-12-07)
window.DATA = {
  "meta": {
    "title": "경쟁사 상세페이지 분석",
    "category": "매트리스·숙면 · 바르누이 vs 경쟁사 7곳",
    "updated": "2026-12-07 16:10",
    "isSample": false,
    "aiAnalyzed": true,
    "problem": "유입 대비 구매 전환이 낮음",
    "runId": "manual-20261207-1"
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
    },
    {
      "id": "c2",
      "name": "하루공식",
      "isOurs": false,
      "url": "https://harugongsik.co.kr/",
      "pageUrl": "https://harugongsik.co.kr/product/detail.html?product_no=11",
      "platform": "자사몰",
      "product": "하루공식 매트리스 공식01·03 · 슈퍼싱글",
      "listPrice": 2000000,
      "salePrice": 499000,
      "coupon": "회원가입 첫 구매 10,000원",
      "shipping": "전국 무료배송 · 전문 기사 설치 · 배송일 지정",
      "gift": "포토리뷰 작성 시 스타벅스 쿠폰",
      "bundle": "슈퍼싱글 단일 사이즈",
      "reviews": 141,
      "rating": 5.0,
      "photoReviewPct": null,
      "heroMessage": "키와 몸무게로 만든 당신만의 공식 매트리스",
      "structure": [
        "고민 제기: 왜 고르기 어려울까",
        "답: '누가' 눕는지가 기준",
        "체형별 공식 소개",
        "체형 확인·카카오 문의 버튼",
        "75% 특가 499,000원",
        "구매 혜택 3종",
        "비압축 배송·설치 과정",
        "사람마다 몸이 다른 이유",
        "논문 데이터 기반 체형 공식",
        "제품 구조"
      ],
      "length": "김",
      "video": false,
      "gif": true,
      "usp": [
        "키·몸무게별 맞춤 공식",
        "비압축 배송",
        "한 사이즈·한 가격으로 단순한 구매"
      ],
      "trust": [
        "리뷰 평점 5.0",
        "만족 고객 비율 100%",
        "논문 데이터 기반 설계"
      ],
      "barriers": [
        "정가 200만원 대비 75% 할인 표기는 과장으로 보일 수 있음",
        "리뷰 141건으로 적음",
        "리뷰 영역에 템플릿 코드({$name_or_img_tag})가 그대로 노출됨"
      ],
      "praise": [
        "가성비 좋음",
        "탄탄하고 흔들림 없음",
        "두께감이 있어 안정적"
      ],
      "complaints": [
        "생각보다 단단함"
      ],
      "scores": {
        "price": 3,
        "offer": 4,
        "firstView": 5,
        "usp": 5,
        "trust": 3,
        "review": 3,
        "visual": 4,
        "ease": 5
      },
      "tech": {
        "platform": "카페24",
        "hosting": "카페24 쇼핑몰 호스팅",
        "cdn": "ecimg.cafe24img.com · img.echosting.cafe24.com",
        "tools": {
          "metaPixel": "1763734208045902",
          "naverWcs": "s_3b47b2ab6e55",
          "googleAds": "AW-18566264980",
          "ga4": "G-3C98LWRKRL",
          "gtm": "GTM-KDD7P6K5",
          "clarity": true,
          "kakaoSync": true,
          "naverPay": true
        },
        "seo": {
          "title": "하루공식 매트리스 | 키와 몸무게로 고르는 공식01·공식03",
          "desc": true,
          "og": true,
          "schema": true,
          "viewport": false
        },
        "notes": [
          "목록 외 추가 탐지: 온리뷰(onreview) 리뷰 솔루션, 카카오 톡체크아웃 간편구매",
          "상세를 스크롤해도 오른쪽 구매 박스가 따라옴",
          "메타 설명에 체형 수치(키·몸무게)를 넣어 검색 결과에서 바로 구분됨",
          "메타 CAPI 흔적 없음",
          "분석 상품: 하루공식 매트리스 (product_no=11)"
        ]
      }
    },
    {
      "id": "c3",
      "name": "지누스",
      "isOurs": false,
      "url": "https://www.zinus.co.kr/main/index.php",
      "pageUrl": "https://www.zinus.co.kr/goods/goods_view.php?goodsNo=1000000365",
      "platform": "자사몰",
      "product": "얼티마 럭스S 하이브리드 매트리스 · 슈퍼싱글",
      "listPrice": null,
      "salePrice": 464900,
      "coupon": "상시 15% 할인 적용가",
      "shipping": "설치배송 여부 별도 선택 (미신청·수도권·지방·제주)",
      "gift": "없음",
      "bundle": "프레임 별도 구매",
      "reviews": 3654,
      "rating": null,
      "photoReviewPct": null,
      "heroMessage": "얼티마 럭스S 하이브리드 매트리스 (제품명 + 연출컷)",
      "structure": [
        "제품명·연출컷",
        "독립 포켓 스프링",
        "더블 레이어폼(그린티+젤)",
        "Sanitized 항균",
        "스펙·배송/반품/설치 탭"
      ],
      "length": "김",
      "video": true,
      "gif": true,
      "usp": [
        "그린티+젤 더블 레이어폼",
        "Sanitized 항균 처리"
      ],
      "trust": [
        "현대백화점 그룹",
        "리뷰 3,654건",
        "글로벌 매트리스 기업"
      ],
      "barriers": [
        "'최종 가격은 옵션 선택 후 확인' — 설치배송을 지역별로 따로 골라야 함",
        "쿠폰·사은품 같은 지금 사야 할 이유가 거의 없음"
      ],
      "praise": [
        "상세 내 후기 기준으로는 확인되지 않음"
      ],
      "complaints": [
        "상세 내 후기 기준으로는 확인되지 않음"
      ],
      "scores": {
        "price": 4,
        "offer": 2,
        "firstView": 3,
        "usp": 3,
        "trust": 5,
        "review": 4,
        "visual": 4,
        "ease": 4
      },
      "tech": {
        "platform": "고도몰",
        "hosting": "NHN커머스 고도몰 호스팅",
        "cdn": "godomall-storage.cdn-nhncommerce.com",
        "tools": {
          "metaPixel": "3375185519238668, 788904278249499",
          "naverWcs": true,
          "kakaoPixel": "7712830269025202538",
          "googleAds": "AW-781545976",
          "criteo": true,
          "mobon": "mediacategory 태그",
          "ga4": "G-X63S949F3W",
          "gtm": "GTM-TN2GC8T",
          "naverPay": true,
          "tossPay": true
        },
        "seo": {
          "title": "지누스",
          "desc": true,
          "og": true,
          "schema": false,
          "viewport": true
        },
        "notes": [
          "목록 외 추가 탐지: 타불라, 당근 광고 픽셀, 와이더플래닛",
          "상품 페이지 제목이 '지누스'로 고정돼 검색·공유 시 상품명이 안 보임",
          "오른쪽 구매 박스 고정, 상세·리뷰(3,654)·Q&A 탭 구성",
          "상세는 일부 구간만 샘플로 확인",
          "분석 상품: 얼티마 럭스S 하이브리드 (Best 표시 상품)"
        ]
      }
    },
    {
      "id": "c4",
      "name": "소닉슬립",
      "isOurs": false,
      "url": "https://m.sonicsleep.co.kr/",
      "pageUrl": "https://m.sonicsleep.co.kr/goods/goods_view.php?goodsNo=1000000017",
      "platform": "자사몰",
      "product": "ALL NEW 모션베드 매트리스",
      "listPrice": 2380000,
      "salePrice": 1190000,
      "coupon": "전 카드사 12개월 무이자",
      "shipping": "전국 배송비·설치비 무료",
      "gift": "기능성 경추베개",
      "bundle": "오믈렛 프레임 옵션",
      "reviews": 1813,
      "rating": null,
      "photoReviewPct": null,
      "heroMessage": "신제품 ALL NEW 모션베드 사전예약 OPEN",
      "structure": [
        "이벤트 4종 요약",
        "후기 보기·구매 버튼",
        "신제품 사전예약 OPEN",
        "라이프스타일 연출컷",
        "제품 기능 설명",
        "KC 인증·상품 정보"
      ],
      "length": "김",
      "video": false,
      "gif": true,
      "usp": [
        "프레임 없이 매트리스가 움직임",
        "버튼 하나로 상체·다리 조절",
        "30일 홈 무료체험"
      ],
      "trust": [
        "KC 안전인증",
        "리뷰 1,813건",
        "쇼룸 연중무휴(07~24시)"
      ],
      "barriers": [
        "상세가 매우 길어 핵심 정보를 찾기 어려움",
        "119만원 고가"
      ],
      "praise": [
        "상세 내 후기 기준으로는 확인되지 않음"
      ],
      "complaints": [
        "상세 내 후기 기준으로는 확인되지 않음"
      ],
      "scores": {
        "price": 2,
        "offer": 5,
        "firstView": 4,
        "usp": 5,
        "trust": 4,
        "review": 4,
        "visual": 5,
        "ease": 4
      },
      "tech": {
        "platform": "고도몰",
        "hosting": "NHN커머스 고도몰 호스팅",
        "cdn": "cdn-saas-web-219-166.cdn-nhncommerce.com",
        "tools": {
          "metaPixel": "772976011640251",
          "naverWcs": "s_20e34cd145b7",
          "kakaoPixel": "827103569058942223",
          "googleAds": "AW-16542157339",
          "tiktokPixel": true,
          "mobon": true,
          "dable": true,
          "ga4": "G-TEYMJQQQDZ",
          "gtm": "GTM-NLLH9545",
          "clarity": true,
          "acecounter": true,
          "naverPay": true
        },
        "seo": {
          "title": "소닉슬립 ALL NEW 모션베드 매트리스 | 소닉슬립 공식몰",
          "desc": true,
          "og": true,
          "schema": false,
          "viewport": true
        },
        "notes": [
          "목록 외 추가 탐지: 와이더플래닛, onetag",
          "광고 매체 7곳(메타·네이버·카카오·구글·틱톡·모비온·데이블) 전환추적 — 비교 대상 중 가장 촘촘함",
          "상단 행사 카운트다운 타이머 + 하단 고정 '고객 후기 보기(1,813) / 구매하기' 바",
          "24시간 상담톡 · 카카오 플러스친구 문의 버튼",
          "분석 상품: ALL NEW 모션베드 매트리스 (모션베드 — 일반 매트리스보다 고가 제품군)"
        ]
      }
    },
    {
      "id": "c5",
      "name": "루모스",
      "isOurs": false,
      "url": "https://lumosbed.com/",
      "pageUrl": "https://lumosbed.com/sealy/?idx=108",
      "platform": "자사몰",
      "product": "씰리 포스처피딕 엘리트 하이브리드 하이 포인트 II · 퀸",
      "listPrice": 6879000,
      "salePrice": 3990000,
      "coupon": "블랙프라이데이 쇼룸가 (쇼룸 방문 구매 전용)",
      "shipping": "구매 안내 페이지에 별도 안내",
      "gift": "매트리스 구매 시 프레임 최대 40% 할인",
      "bundle": "프레임 할인 연계",
      "reviews": null,
      "rating": null,
      "photoReviewPct": null,
      "heroMessage": "블랙프라이데이 쇼룸가 · 정상가 대비 약 42%",
      "structure": [
        "행사 쇼룸가",
        "모델 특징 요약",
        "전시 여부 확인·톡톡 문의",
        "단단함(Firm·Medium·Soft) 비교",
        "쇼룸 방문 안내",
        "온라인 구매(스마트스토어) 연결"
      ],
      "length": "짧음",
      "video": true,
      "gif": false,
      "usp": [
        "씰리·템퍼페딕·스턴스앤포스터 미국 수입 모델",
        "일산·하남 쇼룸에서 직접 체험"
      ],
      "trust": [
        "미국 수입 브랜드",
        "쇼룸 운영"
      ],
      "barriers": [
        "행사가는 쇼룸 방문 구매 전용",
        "온라인 구매는 스마트스토어로 이동해야 함"
      ],
      "praise": [
        "확인되지 않음 (구매·설치 후기 페이지 별도)"
      ],
      "complaints": [
        "확인되지 않음"
      ],
      "scores": {
        "price": 1,
        "offer": 3,
        "firstView": 4,
        "usp": 4,
        "trust": 4,
        "review": 2,
        "visual": 3,
        "ease": 2
      },
      "tech": {
        "platform": "아임웹",
        "hosting": "아임웹 호스팅",
        "cdn": "cdn.imweb.me · vendor-cdn.imweb.me",
        "tools": {
          "metaPixel": "246553493808838",
          "naverWcs": "s_1d443e107776",
          "googleAds": "AW-16664120300",
          "ga4": "G-LY8GVZC0DW",
          "naverPay": true,
          "kakaoPay": true,
          "tossPay": true
        },
        "seo": {
          "title": "씰리 엘리트 하이브리드 하이 포인트 II | 루모스",
          "desc": true,
          "og": true,
          "schema": true,
          "viewport": true
        },
        "notes": [
          "목록 외 추가 탐지: 당근 광고 픽셀",
          "자사몰은 정보·쇼룸 예약용, 결제는 스마트스토어 — 자사몰 픽셀로는 구매 전환이 잡히지 않는 구조",
          "프리미엄 수입 매트리스 쇼룸형(O2O) — 가격대가 달라 직접 경쟁보다는 참고용",
          "분석 상품: 씰리 포스처피딕 엘리트 하이브리드 하이 포인트 II"
        ]
      }
    },
    {
      "id": "c6",
      "name": "수면밀도",
      "isOurs": false,
      "url": "https://mildo.kr/",
      "pageUrl": "https://mildo.kr/product/detail.html?product_no=10",
      "platform": "자사몰",
      "product": "코어 릴랙스 매트리스(미디엄 하드) · 슈퍼싱글 기준 (싱글 299,000원)",
      "listPrice": 1150000,
      "salePrice": 399000,
      "coupon": "주간 특별 프로모션가(12/2~12/8) — 사이즈·단단함별 가격표 텍스트로 공개",
      "shipping": "전국 무료 배송·기사 설치, 지정일 배송 가능 / 바로 출고 시 수도권 72시간",
      "gift": "제습제 동봉 (방수 커버는 추가구성)",
      "bundle": "침대 프레임 4종·텐셀 방수 커버 추가구성",
      "reviews": 54927,
      "rating": 4.9,
      "photoReviewPct": null,
      "heroMessage": "허리디스크 환자가 만든 매트리스",
      "structure": [
        "구매 박스(평점 4.9·리뷰 54,927)",
        "의료기기 아님 고지",
        "단 하나의 매트리스(브랜드 철학)",
        "미국 특허·Forbes 선정",
        "판매 1위 배지·누적 판매 267,510·리뷰 81,362",
        "허리 편안 보장제(30~100일 교환·반품)",
        "강남 쇼룸 체험",
        "100일 사용자 설문(허리 편안 95.8%)",
        "실제 리뷰(네이버·오늘의집)",
        "주간 프로모션 가격표",
        "배송 방식·지역별 배송일",
        "원인 설명(코어 긴장)",
        "레이어 설계",
        "안전 인증(라돈·KCL 내구성·FITI)",
        "국내 전용 생산 라인",
        "기부",
        "추가구성(방수 커버)"
      ],
      "length": "김",
      "video": false,
      "gif": false,
      "usp": [
        "허리디스크 환자가 직접 만든 매트리스",
        "매트리스는 단 하나만 계속 업그레이드",
        "코어 긴장을 줄이는 3중 코어서포트",
        "허리 편안 보장제"
      ],
      "trust": [
        "누적 판매 267,510·누적 리뷰 81,362",
        "평점 4.9",
        "미국 특허(USPTO)·Forbes 2026 Best Brand",
        "라돈·KCL 내구성·FITI 시험성적서 번호 공개",
        "100일 사용자 설문 95.8%·98.8%",
        "강남 쇼룸"
      ],
      "barriers": [
        "옵션이 배송 방법·단단함·사이즈 3단계 + 추가구성까지 있어 선택 단계가 많음",
        "허리 편안 보장제는 30일 이상 사용 후, 왕복 배송비 고객 부담"
      ],
      "praise": [
        "허리를 탄탄하게 받쳐줌",
        "아침에 허리 뻐근함이 사라짐",
        "꺼짐 없이 지지력 좋음"
      ],
      "complaints": [
        "상세 내 후기 기준으로는 확인되지 않음"
      ],
      "scores": {
        "price": 4,
        "offer": 4,
        "firstView": 4,
        "usp": 5,
        "trust": 5,
        "review": 5,
        "visual": 4,
        "ease": 4
      },
      "tech": {
        "platform": "카페24",
        "hosting": "카페24 쇼핑몰 호스팅",
        "cdn": "cafe24.poxo.com · img.echosting.cafe24.com",
        "tools": {
          "metaPixel": "825011428502689",
          "naverWcs": "s_57765e43afe8",
          "kakaoPixel": true,
          "googleAds": "AW-10969520998",
          "criteo": true,
          "ga4": "G-YDMEENFK76 외 1개",
          "gtm": "GTM-MLW3LXGZ, GTM-NDWFDNG",
          "crema": "크리마 리뷰",
          "channeltalk": true,
          "naverPay": true
        },
        "seo": {
          "title": "[수면밀도] 허리디스크 환자가 만든 매트리스 S/SS/Q/K",
          "desc": true,
          "og": true,
          "schema": true,
          "viewport": true
        },
        "notes": [
          "바르누이와 같은 카페24에 같은 '허리' 포지셔닝 — 가장 직접적인 경쟁사. 슈퍼싱글 가격도 399,000원으로 바르누이와 동일",
          "목록 외 추가 탐지: 아이템스카우트 픽셀, 구글 리마케팅(doubleclick) — 메타·네이버·카카오·구글·크리테오까지 전환·리타겟팅 수집이 촘촘함",
          "메타 CAPI는 소스에서 직접 확인되지 않음(서버 연동이라 보이지 않을 수 있음)",
          "상세 대부분이 텍스트(HTML)라 가격표·배송·보장 정책을 검색엔진과 고객이 바로 읽을 수 있음",
          "스크롤해도 구매 버튼이 따라오는 고정 영역 있음",
          "메타 광고 라이브러리: 매트리스와 함께 설계된 베개 신규 광고 집행 중(12/1~), 네이버플러스스토어 협력광고도 운영"
        ]
      }
    },
    {
      "id": "c7",
      "name": "모먼스트",
      "isOurs": false,
      "url": "https://momenst.co.kr/",
      "pageUrl": "https://momenst.co.kr/product/detail.html?product_no=34",
      "platform": "자사몰",
      "product": "카유 침대 단단한 매트리스 32cm · 슈퍼싱글 기준 (싱글 545,000원)",
      "listPrice": null,
      "salePrice": 695000,
      "coupon": "없음 (상단 띠배너에 무이자 할부·시즌오프 프로모션 문구만)",
      "shipping": "무료 직접배송, 평일 13시 전 주문 시 당일 발송",
      "gift": "없음",
      "bundle": "없음",
      "reviews": 0,
      "rating": null,
      "photoReviewPct": null,
      "heroMessage": "가장 편안한 순간, 모먼스트 (브랜드 문구) — 상세는 제품 사진 위주",
      "structure": [
        "제품 사진 갤러리",
        "가격·사이즈 옵션",
        "품절 버튼",
        "결제 안내(Description)",
        "Details·소재·디자이너 접힘 메뉴",
        "리뷰(0건, 네이버 스마트스토어 후기 위젯)",
        "Q&A"
      ],
      "length": "짧음",
      "video": false,
      "gif": false,
      "usp": [
        "32cm 두께 단단한 매트리스",
        "라이프스타일 화보형 비주얼"
      ],
      "trust": [
        "남양주 자체 공장·서초 쇼룸(하단 사업자 정보)"
      ],
      "barriers": [
        "광고 중인 카유 매트리스가 자사몰에서 품절 표시",
        "자사몰 리뷰 0건 — 후기는 네이버 브랜드스토어에만 있음",
        "상세 설명이 거의 없고 사진·접힘 메뉴 위주",
        "사이즈 추가금이 커서 SS 695,000원·퀸 845,000원"
      ],
      "praise": [
        "자사몰에서 확인 불가 (후기는 네이버 브랜드스토어)"
      ],
      "complaints": [
        "자사몰에서 확인 불가"
      ],
      "scores": {
        "price": 2,
        "offer": 2,
        "firstView": 3,
        "usp": 2,
        "trust": 1,
        "review": 1,
        "visual": 4,
        "ease": 1
      },
      "tech": {
        "platform": "카페24",
        "hosting": "카페24 쇼핑몰 호스팅",
        "cdn": "ecimg.cafe24img.com · cafe24.poxo.com",
        "tools": {},
        "seo": {
          "title": "모먼스트 카유 침대 단단한 매트리스 32cm S/SS/Q/K/LK - 모먼스트",
          "desc": true,
          "og": true,
          "schema": true,
          "viewport": true
        },
        "notes": [
          "자사몰에 메타 픽셀·네이버·카카오·구글 광고 전환 스크립트가 보이지 않음 (아이템스카우트 픽셀, 카페24 로그만 탐지)",
          "판매는 네이버 브랜드스토어(brand.naver.com/momenst) 중심으로 보임 — 자사몰은 브랜드 소개용에 가까움",
          "메타 광고 라이브러리: 12/7 카유 매트리스 광고 4개 신규 집행, 제목이 네이버 상품명 형식(사이즈 5종 묶음)이라 네이버 쪽으로 보내는 광고로 추정",
          "네이버 브랜드스토어는 이번 분석 도구에서 접근이 막혀 가격·리뷰를 확인하지 못함"
        ]
      }
    }
  ],
  "summary": [
    "옵션 금액이 정가 기준(슈퍼싱글 +189,000원)으로 표기되고, 선택하면 정가 739,000원이 떠서 상세의 399,000원과 엇갈려요. 경쟁사 7곳 중 이런 곳은 없어요. 하루공식은 슈퍼싱글 499,000원 하나, 나비엔은 '최대혜택가' 하나만 보여줘요.",
    "새로 넣은 수면밀도가 가장 직접적인 경쟁사예요. 같은 '허리' 포지셔닝에 슈퍼싱글 가격도 399,000원으로 같은데, 리뷰는 5만 4천 건으로 바르누이의 약 6배예요. 사이즈·단단함별 가격표, 배송일, 허리 편안 보장제를 상세 앞쪽에 텍스트로 보여줘서 가격 혼선이 없어요.",
    "첫 화면에서 '왜 이 매트리스인지'가 늦게 나와요. 하루공식은 '왜 고르기 어려울까요?' → 체형 확인 버튼, 나비엔은 고민 제기 → 원인 순으로 바로 들어가요. 바르누이는 상세 약 7천px 뒤에야 제품 소개가 나와요.",
    "구매를 망설이게 하는 위험을 덜어주는 장치가 구매 영역에 안 보여요. 소닉슬립은 12개월 무이자·배송·설치 무료·사은품·30일 홈 체험을 맨 위에, 하루공식은 무료 설치배송·배송일 지정·첫 구매 쿠폰을 앞쪽에 둬요.",
    "하루공식·지누스·나비엔·소닉슬립·수면밀도는 상세를 스크롤해도 구매 버튼이 따라오는데(오른쪽 고정 박스 또는 하단 바), 바르누이는 따라오지 않아요. 메타 CAPI도 없어요. 리뷰 9,581건이라는 압도적인 강점이 전환으로 이어지지 못하고 있어요.",
    "모먼스트는 자사몰보다 네이버 브랜드스토어로 파는 구조예요. 광고 중인 카유 매트리스가 자사몰에선 품절이고 리뷰도 0건이라, 바르누이와 직접 부딪히는 곳은 네이버 쪽이에요."
  ],
  "actions": [
    {
      "priority": 1,
      "area": "가격 표기",
      "issue": "옵션명이 정가 기준 차액, 선택 시 정가 739,000원 노출 → 결제가 399,000원과 불일치",
      "benchmark": "하루공식: 슈퍼싱글 499,000원 한 가격 / 나비엔: 최대혜택가 하나 / 수면밀도: 사이즈×단단함 가격표를 상세에 텍스트로",
      "action": "카페24 옵션명을 '슈퍼싱글(SS) 399,000원'처럼 할인가로 바꾸고 추가금액도 할인가 기준으로 재설정",
      "effort": "낮음",
      "impact": "높음"
    },
    {
      "priority": 1,
      "area": "첫 화면",
      "issue": "제품 소개가 상세 약 7천px 뒤에 등장",
      "benchmark": "하루공식: '왜 고르기 어려울까요?' → 체형 확인 버튼 / 나비엔: 고민 → 원인 → 제품 / 수면밀도: '허리디스크 환자가 만든' 한 줄 + 리뷰 54,927 바로 노출",
      "action": "상세 맨 위에 [허리 고민 한 줄 + 사이즈별 혜택가 + 핵심 3줄(척추전문의·3ZONE·리뷰 9,500+)] 배치, 야구선수·이벤트 섹션은 아래로",
      "effort": "낮음",
      "impact": "높음"
    },
    {
      "priority": 1,
      "area": "위험 해소 혜택",
      "issue": "반품 보장·무료배송·무이자 같은 안심 요소가 구매 영역에 안 보임",
      "benchmark": "소닉슬립: 이벤트 4종(12개월 무이자·배송·설치 무료·사은품·30일 홈 체험)을 상품명 바로 아래 노출 / 수면밀도: 허리 편안 보장제(30~100일 교환·반품)·강남 쇼룸 체험",
      "action": "상품명 아래에 혜택 박스(60일 책임 반품·무료배송·무이자·카카오 쿠폰)를 텍스트로 고정 노출",
      "effort": "낮음",
      "impact": "높음"
    },
    {
      "priority": 1,
      "area": "구매 버튼",
      "issue": "상세를 내려보는 동안 구매 버튼이 따라오지 않음",
      "benchmark": "하루공식·지누스·나비엔: 오른쪽 고정 구매 박스 / 소닉슬립: 하단 고정 '후기 보기/구매하기' 바",
      "action": "PC는 오른쪽 고정 구매 박스, 모바일은 하단 고정 '리뷰 9,581건 보기 / 구매하기' 바 적용",
      "effort": "보통",
      "impact": "높음"
    },
    {
      "priority": 2,
      "area": "라인업 선택 도우미",
      "issue": "화이트·실버·블랙 라벨 차이를 상세 끝에서야 비교 가능",
      "benchmark": "하루공식: 키·몸무게만 넣으면 맞는 공식 추천 + 카카오 상담 버튼",
      "action": "상단에 '내 체형·선호 단단함으로 라벨 고르기' 버튼(간단 질문 2~3개 → 추천 라벨) 추가",
      "effort": "보통",
      "impact": "보통"
    },
    {
      "priority": 2,
      "area": "전환추적",
      "issue": "메타 CAPI 미적용, GA4 측정 ID 2개 중복",
      "benchmark": "나비엔: CAPI 파라미터 빌더 / 소닉슬립: 7개 매체 전환추적",
      "action": "카페24 메타 채널(전환 API) 연동, GA4 중복 정리, 구매 이벤트 검증",
      "effort": "보통",
      "impact": "높음"
    },
    {
      "priority": 2,
      "area": "구매 편의",
      "issue": "추가구성상품 5종이 구매 영역을 길게 차지",
      "benchmark": "하루공식: 옵션 3개(단단함·크기·체형)만",
      "action": "추가구성상품은 접어두거나 '함께 사면 좋은 상품'으로 하단 이동",
      "effort": "낮음",
      "impact": "보통"
    },
    {
      "priority": 3,
      "area": "SEO",
      "issue": "상세 이미지 alt가 '화장품 상품 이미지' 템플릿 문구, 텍스트 정보 거의 없음",
      "benchmark": "하루공식: 메타 설명에 체형 수치 / 나비엔: 텍스트형 상세 + Product 구조화 데이터",
      "action": "이미지 alt를 매트리스 설명으로 수정, 사이즈·배송·반품 정보 텍스트로 추가, Product 구조화 데이터 적용",
      "effort": "보통",
      "impact": "보통"
    }
  ]
};
