# 진연 JINYEON — 공식 홈페이지

검증형 프라이빗 소개팅·매칭 서비스 「진연」의 브랜드 홈페이지입니다.
빌드 과정이 없는 순수 정적 사이트(HTML/CSS/JS)라서 GitHub에 올리고 Cloudflare Pages에 연결하면 바로 배포됩니다.

## 폴더 구성

```
├── index.html      # 메인 페이지
├── 404.html        # 잘못된 주소 접속 시 표시되는 페이지
├── favicon.svg     # 브라우저 탭 아이콘 (두 개의 열린 고리 심볼)
├── robots.txt
├── css/style.css   # 브랜드 컬러·서체 토큰 포함 스타일시트
├── js/main.js      # 메뉴, 스크롤 애니메이션 등 인터랙션
└── img/            # 최적화된 웹용 이미지 (webp)
```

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
| `index.html` 신청 CTA 영역 | `data-placeholder="apply-form"` 링크의 `href="#"`를 실제 신청 폼 주소로 교체 (Tally, Google Forms, 네이버 폼 등) |
| `index.html` 신청 CTA 영역 | `data-placeholder="kakao-channel"` 링크의 `href="#"`를 카카오톡 채널 주소로 교체 (예: `http://pf.kakao.com/_xxxxxx`) |
| `index.html` 푸터 | 상호·대표자·사업자등록번호·통신판매업신고번호를 실제 정보로 교체 |
| `index.html` `<head>` | 도메인 확정 후 `og:image`를 절대 주소로 변경 (예: `https://jinyeon.kr/img/og.jpg`) |

링크를 교체하기 전까지는 신청 버튼을 누르면 "오픈 준비 중" 안내가 뜨도록 되어 있습니다. (`js/main.js`)

## 브랜드 규칙 요약

- 메인 컬러: 딥 버건디 `#5B2633` / 배경: 웜 아이보리 `#F5F0E8` / 본문: 차콜 `#25272A`
- 골드 `#B79A6A`는 심볼과 프리미엄 라인에만 제한적으로 사용
- 제목은 Noto Serif KR, 본문은 Pretendard, 영문 표기는 Cormorant Garamond
- "성혼 보장", "상위 1%", "무조건 매칭" 같은 표현은 사용하지 않음
- 결혼중개 서비스로 오인될 수 있는 문구·이미지(웨딩, 반지 등)는 사용하지 않음
