# 진연 JINYEON — 공식 홈페이지

검증형 프라이빗 소개팅·매칭 서비스 「진연」의 브랜드 홈페이지입니다.
빌드 과정이 없는 순수 정적 사이트(HTML/CSS/JS)라서 GitHub에 올리고 Cloudflare Pages에 연결하면 바로 배포됩니다.

## 폴더 구성

```
├── index.html      # 메인 — 브랜드 소개와 각 페이지로 가는 길잡이
├── about.html      # 진연 소개 — 이름의 의미, 시작한 이유, 운영 원칙, 공간 기준
├── verify.html     # 검증 기준 — 3단계 검증, 수집 정보와 공개 범위, 심사·매너 기준
├── programs.html   # 프로그램 — 라운드·셀렉트·테이블·소셜 상세, 진행 시간표
├── process.html    # 참여 방법 — 신청부터 연결까지 10단계, 상태 안내, 환불 원칙
├── faq.html        # 자주 묻는 질문 — 4개 주제, 15개 문답
├── apply.html      # 참가 신청 — 신청 전 준비물과 이후 절차
├── terms.html      # 이용약관 (초안 — 오픈 전 법률 검토 필요)
├── privacy.html    # 개인정보처리방침 (초안 — 오픈 전 전문가 검토 필요)
├── 404.html        # 잘못된 주소 접속 시 표시되는 페이지
├── favicon.png     # 브라우저 탭 아이콘 (한옥·달 심볼)
├── robots.txt
├── sitemap.xml     # 검색엔진용 (도메인 확정 후 주소 교체 필요)
├── css/style.css   # 브랜드 컬러·서체 토큰 포함 스타일시트 (전 페이지 공용)
├── js/main.js      # 메뉴, 아코디언, 스크롤 애니메이션 (전 페이지 공용)
└── img/            # 최적화된 웹용 이미지 (webp)
```

모든 페이지가 같은 헤더·푸터·스타일시트를 씁니다. 메뉴를 하나 추가하려면
각 HTML 파일의 `<nav class="nav">`와 푸터 `<nav class="footer-nav">` 두 곳만
같은 형태로 고치면 됩니다.

## 배포 방법 (GitHub → Cloudflare Pages)

1. **GitHub 저장소 만들기**
   - GitHub에서 새 저장소를 만듭니다. (예: `jinyeon-web`, Private 권장)
   - 이 폴더의 파일 전체를 저장소에 올립니다.
   ```bash
   git init
   git add .
   git commit -m "진연 홈페이지 오픈"
   git branch -M main
   git remote add origin https://github.com/계정명/jinyeon-web.git
   git push -u origin main
   ```

2. **Cloudflare Pages 연결**
   - Cloudflare 대시보드 → Workers & Pages → Create → Pages → **Connect to Git**
   - 방금 만든 저장소를 선택합니다.
   - 빌드 설정은 아래처럼 비워 둡니다.
     - Framework preset: **None**
     - Build command: (비워 둠)
     - Build output directory: `/`
   - Save and Deploy를 누르면 1분 안에 `프로젝트명.pages.dev` 주소로 배포됩니다.

3. **도메인 연결 (선택)**
   - Pages 프로젝트 → Custom domains → 보유한 도메인(예: jinyeon.kr)을 추가하면
     Cloudflare가 DNS와 SSL을 자동으로 설정합니다.

4. **수정 반영**
   - 이후에는 파일을 수정해 `git push`만 하면 자동으로 재배포됩니다.

## 오픈 전에 바꿔야 하는 것

| 위치 | 내용 |
|---|---|
| `index.html`, `apply.html` | `data-placeholder="apply-form"` 링크의 `href="#"`를 실제 신청 폼 주소로 교체 (Tally, Google Forms, 네이버 폼 등) |
| `index.html`, `apply.html` | `data-placeholder="kakao-channel"` 링크의 `href="#"`를 카카오톡 채널 주소로 교체 (예: `http://pf.kakao.com/_xxxxxx`) |
| 전 페이지 푸터 | 상호·대표자·사업자등록번호·통신판매업신고번호를 실제 정보로 교체 (7개 HTML 파일 모두) |
| 전 페이지 `<head>` | 도메인 확정 후 `og:image`를 절대 주소로 변경 (예: `https://jinyeon.kr/img/og.jpg`) |
| `sitemap.xml` | `https://example.com`을 실제 도메인으로 교체 |
| `terms.html` | 상호·시행일 확정 후 반영, 정식 시행 전 법률 검토 |
| `privacy.html` | 개인정보 보호책임자와 연락처, 위탁 업체 현황 추가 |
| `programs.html` | 회차별 실제 참가비가 정해지면 금액 표기 확인 |

푸터와 사업자 정보처럼 모든 페이지에 같이 들어가는 내용은 아래 명령으로 한 번에 바꿀 수 있습니다.

```bash
# 예: 상호를 일괄 교체
sed -i 's/상호 ○○○○/상호 진연/g' *.html
```

링크를 교체하기 전까지는 신청 버튼을 누르면 "오픈 준비 중" 안내가 뜨도록 되어 있습니다. (`js/main.js`)

## 페이지별 담은 내용

| 페이지 | 핵심 내용 |
|---|---|
| 메인 | 히어로, 포지셔닝, 일하는 방식 3가지, 프로그램 요약, 신뢰 요약 |
| 진연 소개 | 이름 풀이(眞·緣)와 로고 의미, 앱·결정사 비교표, 불편 5가지와 해결, 6단계 방식(Verify~Trust), 운영 원칙 6가지, 공간 선정 기준 6가지, 참여 고객 유형 4가지 |
| 검증 기준 | Level 1~3 검증 상세와 정보 처리 원칙, 수집 정보·공개 범위 표, 프로필·연락처 공개 5원칙, 심사 기준 표, 매너 코드 6종, 사건 대응 6단계 |
| 프로그램 | 4개 프로그램 상세(대상·인원·참가비·추천 대상), 라운드 120분 시간표, 셀렉트 6단계 흐름, 자리 구성 원칙 4가지, 준비 중인 상품 |
| 참여 방법 | 만남 전·당일·이후 3단계 10스텝, 현장 약속 4가지, 비매칭 안내 문구, 신청 상태 5종 표, 취소·환불 원칙 표 |
| 자주 묻는 질문 | 신청과 승인 / 프로필과 개인정보 / 진행 방식 / 결제와 환불 — 총 15문항 |
| 참가 신청 | 신청 전 준비물 3가지, 신청 이후 4단계, 신청 전 자주 묻는 질문 |
| 이용약관 | 서비스 성격, 이용 자격, 신청·승인, 프로필 정보의 한계, 금지 행위, 제재와 이의신청, 참가비, 취소·환불, 책임 범위 — 13개 조항 |
| 개인정보처리방침 | 수집 항목 표, 수집하지 않는 정보, 신분증 처리, 분리 동의 표, 공개·전달 원칙, 보유 기간 표, 위탁, 이용자 권리, 안전조치 |

## 브랜드 규칙 요약

브랜드 무드보드의 컬러 팔레트를 CSS 변수로 그대로 옮겨 두었습니다. (`css/style.css` 최상단)

| 토큰 | 값 | 쓰임 |
|---|---|---|
| Cream | `#F7F5F0` | 기본 배경 |
| Sand Beige | `#E4DACE` | 보조 배경, 태그 |
| Oat | `#DBCDBD` | 구분선 |
| Warm Taupe | `#B7A898` | 캡션, 장식 |
| Light Sage | `#C5D1BE` | 부드러운 포인트 |
| Muted Cocoa | `#8D7869` | 브랜드 액센트, 아이콘 |
| Champagne Gold | `#E7D3B0` | 프리미엄 포인트 (준비 중 카드 등) |

버튼과 링크에는 대비 확보를 위해 코코아를 한 단계 어둡게 한 `#6B5A4E`를 씁니다.
색을 바꾸실 때는 각 HTML이 아니라 `css/style.css`의 `:root` 변수만 고치면 전 페이지에 반영됩니다.

- 서체: 한글은 Pretendard(대체 Noto Sans KR), 영문 강조는 Cormorant Garamond / Playfair Display
- 심볼: 달과 한옥 정자, 물결 (`img/mark.png` 잉크 / `mark-light.png` 크림 / `mark-cocoa.png` 워터마크)
- "성혼 보장", "상위 1%", "무조건 매칭" 같은 표현은 사용하지 않음
- 결혼중개 서비스로 오인될 수 있는 문구·이미지(웨딩, 반지 등)는 사용하지 않음

## 법무 관련 참고

`terms.html`과 `privacy.html`은 사업기획서와 운영 매뉴얼의 기준을 옮긴 **초안**입니다.
두 페이지 상단에 초안임을 알리는 안내 박스가 들어가 있으니, 정식 오픈 전에는
아래를 확인한 뒤 안내 박스를 지워 주세요.

- 관할 구청·세무서에 업종(전시·컨벤션 및 행사대행업 749907)과 결혼중개업 해당 여부 확인
- 개인정보·전자상거래 전문가에게 실제 신청서 항목, 동의 화면, 결제 구조를 제시해 검토
- 통신판매업 신고 여부와 청약철회·환불 기준이 소비자분쟁해결기준에 어긋나지 않는지 확인
