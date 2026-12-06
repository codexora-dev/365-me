# 365, ME — 2026 Edition

Your year. Your story. Your 365.

12개 질문으로 한 해를 돌아보고, 8개 장면으로 결과를 감상하고, 고해상도 카드로 간직하는 브라우저 전용 연말 결산입니다.

배포: https://codexora-dev.github.io/365-me/

## 실행

빌드나 설치가 필요하지 않습니다. `python -m http.server 3650` 실행 후 http://localhost:3650 에 접속하세요. JSON과 ES 모듈을 사용하므로 파일을 직접 더블클릭하는 file:// 실행은 지원하지 않습니다.

## 구조

- index.html / recap.html / result.html / privacy.html / 404.html: 각 사용자 흐름
- css/style.css: 로컬 폰트, 디자인 시스템, 반응형 및 모션 감소
- js/config.js: 서비스 이름, 연도, 다음 연도, 버전, 저장 키, 배포 주소
- js/recap.js / storage.js: 질문 진행, 복원 및 저장소 예외 처리
- js/analyzer.js: 결정적 점수 분석과 개인화
- js/graphics.js: 유형별 독립 Canvas 심볼 8종
- js/generator.js / share.js: 전용 이미지 렌더링과 공유
- data/: 질문, 가중치, 유형, 기본 문구, 테마
- assets/fonts/: Pretendard Variable 및 OFL 라이선스
- assets/images/og.png: 직접 제작한 소셜 미리보기
- tests/: Node 기본 테스트 러너를 사용하는 분석 테스트

## GitHub Pages

공개 저장소의 main 브랜치를 푸시하고 Settings → Pages → Deploy from a branch → main / (root)를 선택합니다. 모든 내부 경로는 상대 경로로 작성되어 프로젝트 하위 경로에서도 동작합니다. .nojekyll로 정적 파일을 그대로 제공합니다.

## 콘텐츠 수정

questions.json에서 title, hint, options 및 weights를 수정합니다. 선택지 id는 저장값과 연결되므로 기존 배포 데이터와 호환성을 고려하세요. 동점은 첫 유효 점수 답변의 유형을 우선하고, 그래도 같으면 types.json의 순서로 결정합니다. 모든 응답이 없는 경우 첫 유형을 기본값으로 사용합니다. 실제 흐름에서는 필수 질문을 완료해야 합니다. 내년 기대 질문은 올해 유형 점수에 영향을 주지 않습니다.

유형을 추가하려면 types.json의 유형 정보와 questions.json의 가중치, themes.json 및 graphics.js의 그래픽을 함께 추가하세요. generator.js는 같은 심볼 렌더러를 사용합니다.

## 연도 변경

config.js의 year, nextYear, storageKey와 필요 시 version을 변경하세요. 공개 HTML의 에디션 문구, 홈 타이포그래피, 메타 정보, privacy.html 갱신일과 OG 이미지를 함께 갱신하세요. 현재 질문·이미지의 동적 연도는 config.js를 참조합니다. 배포 주소 변경 시 config.js, HTML 메타, robots.txt, sitemap.xml, README 주소를 함께 변경하세요.

## 저장과 개인정보

이 서비스 전용 LocalStorage 키만 사용합니다. 답변은 외부로 전송하지 않고 URL에도 넣지 않습니다. 입력값은 textContent와 Canvas로 렌더링합니다. 손상/다른 버전 저장값은 무시합니다. 저장 불가 환경에서는 메모리에서 질문과 결과를 진행하지만 새로고침/페이지 이동 시 기록이 사라질 수 있습니다. 개인정보 안내에서 결산 기록만 삭제할 수 있습니다.

개인 문장은 공유 이미지에서 기본 제외합니다. 공개 체크 시 공간에 맞춰 줄여 표시하므로 다운로드 전 미리보기를 확인하세요. 링크 공유는 첫 화면으로 연결됩니다. GitHub 호스팅의 접속 로그는 GitHub 정책이 적용됩니다.

## 검증

`npm test`로 분석 테스트를 실행합니다. 브라우저 테스트는 개발 환경에서 `npm install --no-save playwright`, `npx playwright install chromium` 후 `node tests/browser.cjs`, `node tests/edge-cases.cjs`로 실행합니다. 별도 터미널에서 3650 포트의 로컬 서버를 실행하고 스크린샷용 work 폴더를 만들어야 합니다. 브라우저 검증과 제한 사항은 TEST-RESULTS.md를 참고하세요.

## 외부 리소스와 라이선스

Pretendard: Copyright (c) 2021 Kil Hyung-jin 및 원저작자, SIL Open Font License 1.1. 원본: https://github.com/orioncactus/pretendard . 전체 라이선스는 assets/fonts/OFL.txt에 포함했습니다. 폰트를 로컬 제공하며 외부 폰트 요청이 없습니다. 그래픽과 OG 이미지는 프로젝트에서 직접 제작했습니다. 런타임 외부 라이브러리, 광고 및 추적 스크립트는 없습니다. 소스 코드는 MIT 라이선스입니다.

## 제한 사항과 향후 개선

네이티브 파일 공유는 브라우저가 canShare로 지원을 확인한 경우에만 표시합니다. 이외에는 PNG 저장과 서비스 주소 복사를 제공합니다. 오프라인 캐시/PWA는 포함하지 않으며 첫 실행과 JSON 로딩에 네트워크가 필요합니다. 저장 데이터가 없는 다른 기기에서는 복원할 수 없습니다. 긴 개인 문장은 카드에서 줄여 표시합니다. 실제 iOS/Android 기기 검증과 Lighthouse 정량 측정은 별도 수행이 필요합니다. 향후 접근성 사용자 테스트, 연도별 콘텐츠 패키지, 선택적 오프라인 지원을 검토할 수 있습니다.


## 겨울 엽서 디자인 업데이트

연말 편지와 작은 겨울 소품을 중심으로 시각 디자인을 변경했습니다. SVG 편지 일러스트레이션은 직접 제작했으며, 결과의 배낭·트리·장갑·등불·별·스노볼·머그·문은 Canvas에서 그립니다. 화면과 PNG가 동일한 렌더러를 사용합니다. 기존 질문과 저장 데이터는 호환됩니다.

추가 로컬 폰트: Gowun Batang Regular, Copyright 2021 The Gowun Batang Project Authors. SIL Open Font License 1.1. 라이선스: assets/fonts/Gowun-OFL.txt. 원본: https://github.com/google/fonts/tree/main/ofl/gowunbatang


## 연말 기념 카드 개편

결과 카드는 깊은 초록 프레임, 겨울 가지 장식, 아치형 눈 풍경과 큰 일러스트로 구성됩니다. 1080 정사각형, 1350 세로 엽서, 1920 스토리마다 위치와 크기를 별도로 지정하여 겹침을 방지합니다. 저장 화면은 격자 포장지 위 미리보기와 세 가지 크기 버튼을 제공합니다. 개인 메모는 기본 제외하며 켜면 카드의 남은 공간 안에서 줄여 표시합니다. 질문과 저장된 결과는 계속 호환됩니다.
