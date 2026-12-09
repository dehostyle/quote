# 드호스타일 케이터링 견적 프로그램 — 원본(소스)

이 가지(`source`)는 프로그램을 고칠 때 쓰는 원본입니다. 고객이 보는 화면은 `gh-pages` 가지, 접수 서버 코드는 `server` 가지에 있습니다.

| 가지 | 내용 |
|---|---|
| `gh-pages` | 게시된 화면 (https://dehostyle.github.io/quote/) |
| `server` | 접수 서버 코드 `Code.gs` (Google Apps Script, dehostyle0 계정의 "드호 견적 접수 서버" 프로젝트에 붙여 넣는 파일) |
| `source` | 원본: 화면 조립 스크립트, 단가표·계산 엔진, 서버 원본, 검증 스크립트 |

## 고치는 순서
1. 이 가지를 `/home/claude/quote` 에 둡니다(빌드 스크립트가 이 경로를 씁니다).
2. 화면은 `patch/` 와 `src/page.v7-backup.html`, 단가·계산은 `src/engine.js`, 메일·서버는 `server/server.src.js` 를 고칩니다.
3. `./build.sh` 를 실행합니다. 시안(`index.html`), 운영본(`site/`), 서버 코드(`server/Code.gs`)가 만들어지고 계산 검증(137건)과 서버 검증(79건)이 함께 돕니다.
4. `site/` 내용을 `gh-pages` 가지에 올립니다.
5. `src/engine.js` 나 `server/server.src.js` 를 고쳤다면 `server/Code.gs` 를 Apps Script 편집기에 다시 붙여 넣고 **배포 관리 → 수정 → 새 버전**으로 배포합니다(주소는 그대로 유지). 화면과 서버의 단가표 버전이 다르면 드호 접수 메일에 경고가 표시됩니다.

## 게시 주소
| 주소 | 용도 | 링크 미리보기 |
|---|---|---|
| `…/quote/` | 1단계 견적 | 드호스타일 케이터링 견적 |
| `…/quote/pay/` | 2단계 결제 · 계약 안내 (열면 `#step2` 화면으로 넘어감) | 드호스타일 결제 · 계약 안내 |
| `…/quote/check/` | 3단계 행사 준비 체크사항 (열면 `#step3` 화면으로 넘어감) | 드호스타일 행사 준비 체크사항 |
| `…/quote/mail/` | 직원용 안내 메일 서식 (`mailkit/index.html`) | 없음 |

카카오톡 등은 주소의 `#` 뒤를 보지 않습니다. 그래서 단계마다 따로 주소를 두었고, 제목·설명·사진은 `build.sh` 의 `hop(...)` 에서 정합니다. 미리보기 사진은 `mailkit/make_og.py` 로 만듭니다. 예전 주소(`#step2`, `#step3`)도 그대로 열립니다.

## 주의
- `img/` 에는 게시해도 되는 이미지 103개만 둡니다(링크 미리보기용 `og-*.jpg` 3개 포함). 직인이 들어간 파일은 올리지 않습니다.
- 접수 서버 주소는 `server/endpoint.txt`, 게시 주소는 `server/sites.json` 에 있습니다.
