# 결정 기록

## D15 — Session-owned input callbacks / 2026-10-13

- Context: the approved systematic edge audit reproduced premature IME scoring, a detached choice submitting a new question, and a cancelled challenge's queued timer ending learning.
- Options: disable additional controls globally; change scoring/records; guard events by their owning question/session.
- Decision: preserve bank/XP/record/retention contracts. Rendered choice and SVG callbacks capture the question; timers capture a generation incremented only after seed validation; composition/229 Enter does not submit.
- Rationale: an event belongs to the condition that created it. Invalid seed entry must preserve the active session and timer.
- Affected: dist/src/app.js, test/app.test.js, test/edge-cases.test.js, tools/edge-browser.mjs, docs/edge-cases-20261013.md and verification.
- Follow-up: Node CI covers the failures; browser harness is manual. OS IME, real long expiry and atomic cross-tab storage remain untested. No architecture or storage policy change.

## D14 — 반례 도전과 저장 부분 실패 안내 / 2026-10-13

- 맥락: 자동 구현 승인 범위에서 수치 변형을 넘어 조건·반례를 설명하는 학습을 보강합니다. 개인 성취 저장 뒤 공유 요약 실패가 안내되지 않는 경로도 재현했습니다.
- 대안: 기존 v2 생성 조건 교체 / 자유 서술 자동 채점 / 기존 풀이 뒤 별도 고정 추론 도전과 자기 점검 해설.
- 결정: 10범주의 자체 제작 도전을 제출 후 제공합니다. 시험 중에는 숨기고 종료 복습에만 표시합니다. 답 입력·새 점수·완료 수·저장은 추가하지 않습니다. 개인 저장 성공/공유 실패는 부분 성공으로 안내합니다.
- 이유: 기존 seed/오답 재현과 48문제군 완료 계약을 유지하면서 조건이 실패하는 사례를 탐구할 수 있습니다. 저장 실패 시 이미 저장된 개인 증거와 다른 앱 요약을 보존합니다.
- 영향: transfer.js, app.js, index.html, styles.css, test/app.test.js, README/architecture, learning-provenance/verification.
- 후속 검토: 자기 설명은 사람이 해설과 비교하며 증명 자동 평가가 아닙니다. 10도전은 새로운 완료 문제군으로 세지 않습니다. 다중 탭 원자성·공개 랭킹 경계는 D11/D12 그대로입니다.

## D01 — 독립 정적 사이트

- 맥락: 네 프로젝트를 별도 GitHub Pages 저장소로 공개 요청.
- 대안: 하나의 사이트 / 별도 서버 기반 사이트 / 독립 정적 사이트.
- 결정: 독립 저장소, 브라우저 JS, 외부 런타임 의존성 없음, dist만 배포.
- 이유: 기존 Pages 운영 방식 유지, 개인정보·운영비 최소화.
- 영향: package.json, dist/, workflow, architecture.md.
- 후속 검토: 공개 배포의 실제 브라우저 검증.

## D02 — 내 기기 기록과 전체 랭킹 구분

- 맥락: 사용자 랭킹 서버는 구축 의견 요청이며 신규 DB는 꼭 필요할 경우에만 허용.
- 대안: 즉시 DB 생성 / 가짜 랭킹 / 기기 내 기록과 서버 제안 분리.
- 결정: 현재 게임·학습 기록만 브라우저에 저장, 기록 삭제 제공. 외부 전송·계정·전역 랭킹 없음. 서버 제안은 구현 상태와 분리.
- 이유: Neon은 DB이며 공개 점수 제출을 검증할 API가 별도로 필요. 비용·보존·위변조 검증을 먼저 정해야 함.
- 영향: core.js, app.js, README.md.
- 후속 검토: 서버 권위 재현/런 티켓/속도 제한과 무료 한도 확정 후 연결.

## D03 — 재현 가능한 도전 코드

- 맥락: 반복 플레이는 무작위, 친구와 같은 문제·판 비교는 동일 조건 필요.
- 대안: Math.random만 사용 / 모든 판 고정 / seed 기반 생성.
- 결정: 새 판은 crypto 기반 seed; 같은 버전·설정·seed면 같은 초기 조건. 입력은 길이·문자 제한. 게임별 규칙 검증과 생성 시험.
- 영향: model, core, app, tests.
- 후속 검토: 클라이언트 점수는 전체 랭킹 증거로 신뢰하지 않음.

## D04 — 규칙과 작업 화면

- 맥락: 시각적인 소개보다 실제 학습·플레이 완주가 중심인 서비스 요청.
- 대안: 공통 카드형 소개 사이트 / 프로젝트별 직접 조작 화면.
- 결정: 56개 범주·단계 조합의 템플릿 생성 방식을 선택했습니다. 임의 AI 호출보다 정답·풀이의 일관성과 재현성이 중요하기 때문입니다. 오답 조건을 저장하고 복습 성공 때 제거하며, 개념 템플릿 반복을 무한한 서로 다른 문항으로 홍보하지 않습니다.
- 이유: 학습과 플레이 결과를 재현하고 확인할 수 있게 함.
- 영향: dist/src/, dist/index.html, dist/styles.css, test/, README.md.
- 후속 검토: 공개 URL에서 조작과 작은 화면 검증. 기록 보존 범위 변경은 별도 결정 기록 필요.

## D05 — 은행 v2와 v1 오답 보존 (2026-10-09, LOCAL ONLY)

- 맥락: 문제 수준을 바꾸면서 저장된 seed의 의미와 과거 XP·오답을 유지해야 함.
- 대안: 기존 생성기 직접 교체 / 모든 기록 삭제·초기화 / 버전 라우터와 고정 v1 생성기.
- 결정: questions.js의 v1 생성 로직과 RNG 호출 순서를 그대로 유지. 신규 bank.js에서 v2를 기본으로 제공하고 버전 없는 오답은 v1로 복원. 저장 키 유지, 새 오답에는 버전과 출제 범주 저장. 정답 복습은 버전까지 일치한 항목만 제거. 알 수 없는 레코드는 보존하고 복습에서만 제외.
- 보존 결정: 기존 200개 자동 FIFO 삭제를 중단. 200개 이상일 때 신규 오답만 추가하지 않고 안내. 기존 200개 초과 기록도 로드 시 자르지 않음. 수동 기록 삭제와 정답 복습 제거는 기존 기능 유지.
- 이유: 무관한 과거 기록 손실 없이 조건을 재현. 공개 미래 버전도 과거 seed 의미를 바꾸지 않는 방식으로 추가해야 함.
- 영향: bank.js, app.js, questions.js(고정 의도 주석만), test/bank.test.js, README.md.
- 후속 검토: 주 담당자의 실제 브라우저 기존 기록 마이그레이션 QA. 잘못된 데이터가 있는 기록의 별도 복구 UI는 구현하지 않음; JSON 내보내기로 보존.

## D06 — 추론군·단계·도전 시간

- 맥락: 기존 단일 산술·개념 확인을 수학/전공 다단계 문제로 확대하고 3분 제한을 조정.
- 대안: 큰 숫자로만 난도 증가 / 모든 문항을 수능 기출로 표현 / 자체 제작과 허가된 번안을 구분한 추론군.
- 결정: 16개 범주 × 3개의 서로 다른 추론군 = 48개. 1/2단계는 기본 추론 안내/독립 수행, 3/4단계는 복합 조건 안내/독립 수행. 주사위 패턴·조건 변화는 별도 군으로 중복 계산하지 않음. 혼합 범주는 24개 군을 seed 순열로 순환.
- 시간 결정: 10문제에 20/25/30/40분. 실제 표준 시험 시간이 아닌 연습용 정책. 정답·해설은 종료 후 10문제 전체에서 확인; 미제출을 자동 오답 저장하거나 XP 지급하지 않음. 타이머 콜백뿐 아니라 답 제출 시각도 검사.
- 이유: 조건을 식으로 바꾸고 검산할 시간 확보. 1/2, 3/4가 완전히 다른 네 수학적 난도라고 주장하지 않음.
- 영향: math-bank.js, cs-bank.js, bank.js, app.js, index.html, styles.css, README.md.
- 후속 검토: 인간 학습자 난이도·시간 타당도 검증 NOT_RUN. 그래프형 새 v2 문항은 식/좌표 설명으로 제공하며 v1 그래프 조작을 보존.

## D07 — 출처·라이선스 분리

- 맥락: 사용자가 비상업적 번안을 허용한 MIT OCW 시험 일부의 원문·해설을 주 담당 Codex 에이전트가 조사하고 구현 세션에 근거를 제공.
- 대안: 전부 자체 제작 / 원문 전체 복제 / 필요한 7개 군만 번안.
- 결정: 41개 자체 제작군, 7개 번안군. 매 문항과 저장소 문서에 원저자, 시험, 번호, 원문·해설, CC BY-NC-SA 4.0 및 구체적 변경 고지. 번안 콘텐츠와 그 풀이에 같은 라이선스 적용. 무관한 실행 코드와 자체 제작 콘텐츠 전체에 재허가 고지를 확장하지 않음. MIT 로고·제휴·보증 표현 없음.
- 이유: 출처 투명성과 권리 범위 보존. 실제 수능 기출이라는 근거 없는 주장을 방지.
- 영향: sources.js, math-bank.js, cs-bank.js, content-license.html, app.js, docs/content-bank.md.
- 후속 검토: 비상업적 콘텐츠 정책을 바꾸거나 상업적 배포를 하려면 별도 권리 검토 필요. 이번 작업은 로컬 수정이며 commit/push/deploy 없음.

## D08 — 검증 근거 분리

- 맥락: 생성기 공식을 그대로 복제한 시험만으로 문항 정답을 보증할 수 없음.
- 대안: 자기 정답 재제출만 확인 / 모든 검증을 실제 브라우저에 의존 / 독립 오라클과 UI QA 분리.
- 결정: 48개 군 전체에 별도 오라클. 주사위·정수해·그래프 후보를 열거, 카드 순열·버튼 경계 검증, 코드 문장을 Node VM에서 실행, SQL은 메모리 SQLite 실행, 최적화·적분은 수치 검산. v1 2,240개 출력의 기존 SHA-256 고정. DOM 테스트 더블은 별도 표시하고 실제 브라우저로 표현하지 않음.
- 이유: 정답 로직과 별도 접근으로 수치·조건 오류를 찾고, 렌더링·사용성·표준 난이도는 별도 검증으로 남김.
- 영향: test/bank.test.js, docs/verification-v2.md.
- 후속 검토: 주 담당자 브라우저 smoke 및 인간 문항 검토. SQLite는 SQL 표준 예제 범위의 교차 검증이며 PostgreSQL 연결 증거가 아님.

## D09 — 첫 화면은 복합 조건 독립 풀이 (2026-10-09, LOCAL ONLY)

- 맥락: 주 담당 Codex 에이전트의 실제 브라우저 확인에서 첫 무작위 문항이 1단계 moving-bound의 직접 대입 문제였음. 사용자는 이전 문항이 너무 쉬웠으며 첫 경험부터 수능형·대학 전공형 추론을 원함.
- 대안: 1단계 기본 유지 / 4단계 기본으로 전환 / 이번 후속에서 문제은행 전체를 다시 설계.
- 결정: 페이지 로드 시 수학 혼합·4단계 복합 조건 독립 풀이를 기본으로 선택. HTML selected, JS 초기값, 세션 시작 시 선택 메뉴, 초기 문구를 일치시킴. 1~3단계는 자유롭게 선택 가능. 낮은 단계 smoke는 테스트·인계 문서에서 단계를 명시적으로 선택.
- 이유: 첫 화면부터 사용자가 요청한 복합 추론 경험을 제공. 4단계라는 표시는 제공 조건·안내 유무를 뜻하며 공인 시험 수준 인증으로 해석하지 않음.
- 영향: dist/index.html, dist/src/app.js, test/app.test.js, README.md, docs/verification-v2.md. docs/content-bank.md와 D07의 근거 제공 주체도 주 담당 Codex 에이전트로 정정.
- 후속 검토: 주 담당 Codex 에이전트가 첫 화면·1/4단계 smoke를 실제 브라우저에서 확인. 이 후속 구현 세션은 DOM 테스트 더블과 로컬 검사만 수행하며 새 원문 조사·라이브 검증은 수행하지 않음.

## D10 — 수치 중간값의 선택형 풀이 점검 (2026-10-09, LOCAL)

- 맥락: 수학·전공의 실제 다단계 과제에 정의된 기준에 따른 풀이 입력을 추가하도록 승인받음. 정답과 풀이 점검을 구분해야 함.
- 대안: AI/서버 자유 서술 채점 / 키워드 존재 검사 / 수치 중간값을 각각 독립 점검.
- 결정: composition, triangle-section, bayes, projection, poster-optimum, cpu-scheduling, packet-pipeline, dag-critical-path의 8개 군. 각 라벨의 수치 중간값에 1점, 동치 분수·소수 인정, 빈 값은 미작성, 잘못된 값은 0점. 전체 증명·자유 서술 이해도를 채점한다고 표현하지 않음. 기존 최종 답과 XP는 별개.
- 저장 결정: 입력 최대 40자씩, 2~3개 필드. 입력·점검 결과는 세션 메모리에만, 영속 저장·내보내기 제외. 학습은 제출 후, 시험은 종료 후 기준값/부분 점수를 표시.
- 이유: 기준을 사용자가 읽고 검산할 수 있으며 외부 전송 없이 결정적으로 평가. 7개 번안군의 기존 출처·권리 범위 유지; 번안군의 수치 풀이 점검도 해당 파생 풀이에 포함.
- 영향: reasoning.js, app.js, index.html, styles.css, test/reasoning.test.js, test/app.test.js, README.md, architecture.md.
- 후속 검토: 주 담당자의 실제 브라우저 폼·키보드·시험 종료 피드백 캡처. 인간의 풀이 타당성/문항 난이도 평가 NOT_RUN.

## D11 — 실제 독립 완료 증거의 제한된 기기 저장

- 맥락: 기기별 갤러리 완료 배지는 방문·힌트가 아닌 실제 독립 성취에서 재계산해야 하며 제한된 로컬 저장 추가가 승인됨.
- 대안: 기존 correct/XP를 완료로 환산 / seed만 중복 방지 / 문제군 성취와 실제 조건의 공개·시도 이력 저장.
- 결정: achievements.version=1, allowlist의 48개 family만 성취로 보관. 2·4단계, 첫 시도 정답, 힌트·풀이 기준 미사용, 오답 복습 아님일 때만 문제군을 1회 추가. 조건의 family+기본/복합 구분+params를 저장하여 seed/index 변경 및 1→2/3→4 전환만으로 같은 풀이를 독립 완료로 승격하지 않음.
- 보존 결정: 조건 문자열 최대 1,024자, 최대 1,000개, FIFO 삭제 없음. 한도 이후 새 완료 판정 중단, 기존 완료 보존. 조건 판정은 로컬 학습 보조 기록이며 위변조 방지 인증 아님. XP 1e9 상한을 제출 시에도 적용. 오답 200개 정책·기존 초과/알 수 없는 오답·v1 생성·JSON 내보내기 유지.
- 공개 결정: 힌트·풀이 기준을 실제 열거나 답 제출·건너뜀 때 조건을 기록. 시험 종료 후 미제출 해설을 실제 펼칠 때에도 기록하지만 XP/오답/제출 횟수는 추가하지 않음. 초기 뷰와 닫힌 종료 복습은 성취나 시도로 기록하지 않음.
- 이유: 정답을 본 같은 조건을 새 코드나 단계로 재제출해 완료 수를 늘리는 경로 차단. 실제 사용자 답·풀이 텍스트·날짜 없이 제한된 증거만 저장.
- 영향: achievements.js, app.js, index.html, test/progress.test.js, test/app.test.js, README.md, architecture.md.
- 후속 검토: 브라우저 재로드·공개 해설·저장 차단·삭제 QA는 주 담당자. 한도 변경이나 이력 순환은 별도 결정 필요.

## D12 — 공통 갤러리의 최소 로컬 요약

- 맥락: 사용자가 승인한 교차 앱 계약은 web-lab-progress-v1의 완료 수·전체 수·갱신 시각만 공유. 다른 저장소 수정이나 개인 실행 데이터 열람은 범위 밖.
- 대안: 개인 기록 전체 공유 / 별도 백엔드 / 최소 같은-origin 로컬 집계.
- 결정: progress.js만 공유 저장 경계에 접근. 15개 repo ID 고정 allowlist, 정확한 version/apps 및 completed/total/updatedAt 필드, 정수 0<=completed<=total<=1000, UTC ISO 시각, 문자열 8,192자 상한. 이 서비스 total=48. 실제 새 독립 완료 후 개인 증거 저장 성공 때 검증된 성취 목록에서 완료 수 재계산. 0개·초기 뷰·힌트·해설 열기에서 새 요약 없음; 수가 같으면 시각 유지.
- 오류·삭제 결정: 파싱/형식/한도/저장 오류는 원본 요약을 덮어쓰지 않고 실패. 개인 기록 삭제 성공 후 자기 항목만 제거, 형제 항목 보존. 일부 삭제 실패는 화면에 표시.
- 이유: 갤러리에서 배지를 읽는 데 필요한 최소 정보만 제공. 이름·seed·행동·파일·입력 원문 없음; 네트워크·랭킹 없음.
- 영향: progress.js, app.js, test/progress.test.js, test/app.test.js, index.html, README.md, architecture.md.
- 후속 검토: 주 담당자가 15개 allowlist 복사본과 갤러리 읽기를 통합 검증. localStorage는 원자적 다중 탭 트랜잭션이 아니므로 동시 탭 갱신에는 마지막 쓰기가 적용될 수 있음. 깨진 공유 레코드의 자동 복구/삭제는 구현하지 않음.

## D13 — 문제군 구조 검토와 화면 문구 정리

- 맥락: 다양한 v2 문제군의 정답과 난도를 검토하고 불필요한 홍보·반복·방어적 문구를 줄이도록 승인받음.
- 대안: 수능 난도 보증 / v2 RNG·기존 캠페인 재작성 / 검산 보강·제약 공개·조작에 필요한 안내 유지.
- 결정: 48개 기존 군·v1·v2 seed 의미 보존. CRT/정수해 전체 생성 경계, 실제 CIDR 마스크, FD의 반례 관계, 이분성 증명 오답의 반례로 기존 오라클 보강. 검증한 조건에서 수치 정답 오류는 발견되지 않아 은행 공식은 변경하지 않음. 표본·유한 범위 검증을 인간/수능 난도 인증으로 확대하지 않음.
- UI 결정: 광고성 영어 슬로건과 반복 격려 제거, 간결한 학습/시험/복습 버튼, 단계 선택과 접이식 사용 방법 유지. 4단계 기본·직접 선택 유지. 출처 저자·원문·해설·변경 고지·권리 범위·비상업·동일조건·비제휴와 수능 난도 미검증 안내는 보존.
- 결과 수정: 시험에서 제출/건너뜀/미제출을 구분하고 제출 답 정답률은 실제 입력 답만 분모로 계산. 전체 점수는 정답/10. 건너뜀의 기존 오답·2 XP 규칙은 변경하지 않음.
- 영향: app.js, index.html, styles.css, sources.js, content-license.html, test/audit.test.js, test/app.test.js, README.md, docs/review-improvements.md.
- 후속 검토: 실제 화면·문구·모바일 및 교육 전문가 난도 평가. 이번 구현은 로컬 검사이며 commit/push/provisioning/다른 에이전트 생성 없음.

## 2026-12-25 · 저장하지 못한 풀이의 이탈 보호

시험 종료 여부만으로 이탈을 판단하면 일반 학습에서도 저장 실패 후 풀이를 잃을 수 있다. dist/src/app.js와 dist/index.html에서 기존 미저장 상태를 이탈 확인과 재저장 버튼에 연결했다. 새로운 복구 키를 만들지 않고 기존 잠금과 타 탭 변경 비교를 재사용한다. 재시도 뒤의 오답 수와 경험치, 시험 도중의 이탈 보호를 함께 확인한다.
