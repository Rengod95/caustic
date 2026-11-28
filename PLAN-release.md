# Caustic 릴리즈 준비 계획

작성: 2026-11-28. 기준: `fresnel-ds` 8046477. 8차까지 컴포넌트 검토를 마친 뒤, Caustic을 릴리즈할 수 있는 디자인 시스템으로 만드는 순서를 정한다. Fresnel 소스 교체는 이 계획이 끝난 뒤 따로 진행한다.

## 1. 지금 상태

| 영역 | 상태 |
|---|---|
| 패키지 | `@caustic/react`, `@caustic/tokens`는 `private: true`이고 TS 소스를 그대로 내보낸다. 빌드, `.d.ts`, `files`가 없다. 공개 준비가 된 것은 `@caustic/catalog`, `@caustic/cli`뿐이다. |
| CSS | `@caustic/react/styles.css`가 `tailwindcss`를 import하고 컴포넌트 소스를 `@source`로 읽는다. 쓰는 쪽이 Tailwind 4로 Caustic 소스를 다시 컴파일해야 한다. |
| 의존성 | `lucide-react`가 문서 전용인데 `dependencies`에 있다. Radix 12개는 정확한 버전으로 고정돼 있다. |
| 타입 | Caustic은 TS 5.9.3, `exactOptionalPropertyTypes: false`다. Fresnel은 TS 7, `isolatedDeclarations`, `exactOptionalPropertyTypes`를 쓴다. Fresnel 기준으로 Caustic 소스를 검사한 적이 없다. |
| Fresnel 연결 | Fresnel은 submodule `external/caustic`을 11-17 커밋(fd1de68)에 고정해 쓴다. 검토 1~8차 결과는 아직 Fresnel에 없다. |
| 브랜치 | `fresnel-ds`가 `main`보다 87커밋 앞서 있다. 원격에 정리되지 않은 브랜치가 15개 있다. |
| 게이트 상태 | `gated.json` 120개, `locks.json` 121개 가운데 26개가 지운 컴포넌트다. 살아 있는 컴포넌트 12개는 게이트 기록이 없다. 마지막 기록은 11-17이라 검토로 바뀐 컴포넌트는 모두 다시 게이트해야 한다. `baselines/`에 지운 컴포넌트 폴더가 3개 남아 있다. |
| 카탈로그 | `catalog:check`가 실패한다. caption, copy-line, list-row-button, screen-header, settings-list, shimmer-text 6개에 항목이 없다. |
| CI | `verify.yml` 하나뿐이고 수동 실행이다. 개인 dotfiles 비밀 값이 있어야 돈다. lefthook도 개인 도구(`ws check`)에 기댄다. |
| 외부 강제 의존 | 저장소 밖의 개인 환경이 없으면 기본 명령이 돌지 않는다. justfile이 `~/.config/ws/ws.just`를 import하고 `ws check`, `ws help`, `secrets`를 부른다. `scripts/guard.sh`는 dotfiles에서 복사한 것으로 systemd user scope와 `ws-dev.slice`를 전제한다(macOS와 Windows에는 없다). `just verify`도 guard.sh를 거친다. lefthook pre-commit은 `ws check`를 부른다. CI `verify.yml`은 `DOTFILES_TOKEN`으로 비공개 dotfiles 저장소를 내려받는다. `.env.example`의 주석은 `just secret-add`와 `ws-check-ignore` 표식에 기댄다. `.mise.toml`은 도구 버전을 고정하지만 mise 설치를 요구한다. CLAUDE.md는 `just verify-merge`처럼 개인 작업 흐름을 적는다. |
| 코드 안의 벤더 언급 | react 소스 14개 파일의 주석과 fixture가 Fresnel을 근거로 적는다(composer, settings-list, stepper, copy-line 등). spec 8개도 같다. |
| 중복 코드 | radius 맵이 51개 파일에 있고 내용은 14가지로 갈린다. shadow 맵은 32곳, 입력칸 면 정의는 8곳(input, number-field, select, combobox, picker-trigger, textarea, tag-input, number-stepper)에 따로 있다. |
| 원칙 위반 잔여 | tone 축이 남은 컴포넌트가 55개다. 상태 컴포넌트를 빼면 약 45개가 원칙 10에 어긋난다. 코드가 아닌 곳에 `font-mono`를 쓰는 컴포넌트가 19개다. |
| 문서 | 루트 md 10개 가운데 7개(PLAN 4개, PROPOSAL 2개, COMPONENT-GROUPS)는 지난 계획과 기록이다. 원칙 문서가 따로 없고, 검토에서 정한 원칙 18개와 컴포넌트 성격 분류는 저장소 어디에도 적혀 있지 않다. FOUNDATION.md는 "초안"이고 모션 시간, radius 척도, tone 정의가 지금 코드와 다르다. 숫자 "116"이 justfile, CONTRIBUTING, 문서 앱 agents 페이지에 남아 있다(실제 106). |
| 시험 | 시험 파일은 `packages/cli/tests/check/check.test.ts` 하나뿐이고, React 컴포넌트 단위 시험은 없다. |

## 2. 단계

단계마다 끝 상태를 적었다. 게이트(`pnpm gate*`), `spec:approve`, CI는 검사 개편이 끝나기 전까지 오너가 직접 돌린다.

### 1단계: 원칙과 디자인 언어를 글로 고정

다른 단계가 모두 이 문서를 기준으로 삼으므로 먼저 한다.

- `PRINCIPLES.md`를 새로 쓴다(11-28 완료). 쓰는 쪽(에이전트) 관점의 찾는 법, 기능 분류 7개와 영역 묶음 3개, 상황에서 컴포넌트로 가는 3단계 탐색(의도 10개, 상황 102개), 스타일 축, 디자인 확인, 조립과 변형, 만드는 규칙 B1~B22를 담는다. 특정 앱이나 벤더를 근거로 삼지 않는다.
- FOUNDATION.md를 "디자인 언어" 확정본으로 고친다.
  - tone을 공용 prop에서 빼고, 상태 컴포넌트 전용 prop으로 다시 정의한다.
  - 모션 시간을 `tokens.mjs`(120/180/220/280/400)에 맞춘다. slider처럼 탄성을 쓰는 예외를 허용할지 정하고, 허용하면 `ease-spring-soft` 같은 토큰으로 만든다.
  - radius 어휘를 하나로 정한다. 지금은 토큰 7단계(none~full)와 컴포넌트 prop 11단계(2xs~4xl)가 함께 있다.
  - mono 글꼴은 코드에만 쓴다고 적는다.
- CONTRIBUTING.md의 구현 규칙을 원칙과 맞추고, 숫자를 고친다.
- 저장소에 들어가는 문서는 모두 영어로 쓴다(11-28 결정). 지금 PRINCIPLES.md와 FOUNDATION.md가 한국어이므로 영어로 옮긴다. CONTRIBUTING.md, CLAUDE.md, `skills/caustic/`, 카탈로그 항목, `docs/research/`는 이미 영어다. 이 계획 문서(PLAN-release.md)는 오너 작업 문서라 한국어로 두고, 6단계에서 저장소 밖으로 옮기거나 지운다.
- 끝 상태: 원칙, 디자인 언어, 구현 규칙이 영어 문서 세 개로 나뉘고 서로 모순이 없다.

### 2단계: 남은 컴포넌트에 원칙 적용

- tone 정리(11-28 결정): 디자인 편집, 캔버스, 목록과 내비게이션, 입력칸, 그리고 calendar, popover, context-analytics에서 지운다. 행 단위 상태는 행 prop으로 옮긴다. segmented-control, toggle-group에서도 지운다. button, icon-button, chip, checkbox, switch, slider, radio-group과 loading-indicator, agent-request, avatar, kbd는 tone을 남긴다(결정 3).
- mono 정리: 코드가 아닌 곳의 `font-mono`(고정폭 글꼴 패밀리)를 부모 글꼴로 바꾼다. 숫자 자리를 맞추려고 쓴 곳은 `tabular-nums`로 바꾼다.
- shadow 정리(11-28 결정): 카드류와 surface류(card, well-card, choice-tiles, theme-gallery, property-stack, stack-row, calendar, agent-request, accordion)는 shadow prop을 남긴다. 컨트롤과 편집기, 캔버스 표식에서만 지운다.
- 이름과 존폐(결정 5): screen-header를 지운다. list-navigation을 nav-list로 바꾼다. settings-list는 정하지 않았다.
- 남은 검토 항목을 마무리한다: accordion, number-stepper의 reserved와 mixed, paint-well과 color-well의 tone, radius, shadow.
- 끝 상태: 모든 컴포넌트가 PRINCIPLES.md 점검표를 통과한다. 확인은 "3단계 앞: 검사 개편"에서 만든 G2 원칙 규칙으로 한다.

### 3단계 앞: 코드 품질 도구

지금 Caustic에는 lint와 formatter가 없다. 검사는 `tsc --noEmit`, 토큰과 카탈로그 검사, 시험 파일 하나뿐이다. 2, 3단계에서 코드를 크게 바꾸기 전에 도구부터 들인다. Fresnel이 이미 쓰는 도구와 설정을 기준으로 삼아 두 저장소의 규칙을 맞춘다.

- oxlint(type-aware, `--deny-warnings`)와 oxfmt를 들인다. 처음에는 경고만 모아 수를 보고, 고친 뒤 실패로 바꾼다. 규칙은 `as` 단언, `any`, `!`, default export, `console`, import 순환을 막는다.
- knip으로 쓰이지 않는 export, 파일, 의존성을 찾는다. dependency-cruiser로 패키지 경계를 지킨다(react가 catalog나 gateway를 import하지 않음 등).
- TypeScript는 Fresnel과 같은 설정(`exactOptionalPropertyTypes`, `isolatedDeclarations`, `verbatimModuleSyntax`)으로 올린다. `isolatedDeclarations`는 5단계의 `.d.ts` 생성을 빠르게 한다.
- turbo는 5단계에서 패키지 빌드가 생길 때 들인다. tokens에서 react, catalog, cli로 이어지는 빌드 순서와 캐시가 그때 필요해진다. 지금은 빌드가 없어 얻는 것이 적다.
- 공통 패키지는 따로 만들지 않는다. `lib/`와 `hooks/`(약 1,800줄)는 React 컴포넌트만 쓴다. 패키지 사이에 겹치는 유틸리티도 거의 없다. tokens 빌드의 oklch 계산은 빌드 때만 돌고, react의 `color-math`는 색 선택기용 hex와 hsv 변환이라 서로 겹치지 않는다. 그래서 `@caustic/react`의 하위 경로(`@caustic/react/hooks`, `@caustic/react/utils`)로 내보내기만 한다. 두 패키지 이상이 같은 함수를 쓰게 되면 그때 나눈다.
- 끝 상태: lint, format, knip, 경계 검사가 PR 검사에 들어가고 경고가 0이다.

### 3단계 앞: 검사 개편

지금 게이트는 컴포넌트마다 G0~G6 일곱 단계를 돈다. 검토 1~8차를 지나며 보니, 실제로 쓸모 있던 것은 토큰과 파운데이션 검사, 정적 소스 검사, 접근성 검사였다. 컴포넌트 스펙의 구조와 스타일, 시각 비교는 코드를 한 번 더 적은 것이라 고칠 때마다 다시 맞추는 일만 늘었다. 2단계 전에 검사를 다음처럼 바꾼다.

| 지금 | 바뀐 뒤 |
|---|---|
| G0 기반 | 그대로 두고 키운다. 토큰 빌드 재현, 대비 하한, 테마 범위, 토큰 이름, 시맨틱 참조, 문서 동기화. 저장소에 한 번 돈다. |
| G1 스펙 | 컴포넌트 스펙(`packages/spec`)을 없앤다. 스펙의 props, variants, sizes, slots, states, styles, events, examples는 코드에 이미 있는 것을 글로 한 번 더 적은 것이다. 카탈로그 빌드는 이 값을 코드에서 직접 뽑는다: props와 events는 TS 타입, variant와 size는 cva 설정, slot은 `data-slot`, 예시는 fixture. 코드로 나타낼 수 없는 intent, guidance, 역할, 배치는 지금처럼 `packages/catalog/src/entries/`에만 둔다. catalog.json과 llms.txt는 그대로 만든다. 승인 잠금(`locks.json`, `spec:approve`)도 함께 없앤다. |
| G2 정적 소스 | 키운다. 지금 검사(임의 값, 인라인 스타일, 리터럴 색, 토큰 밖 클래스, 간격 척도, 모션과 z 토큰, 색 언어 CL1~CL6)에 원칙 점검표를 더한다: tone은 상태 컴포넌트와 정한 컨트롤에만, shadow는 떠 있는 것과 카드류, surface류에만, 코드가 아닌 곳의 `font-mono` 금지, "·" 구분자 금지. G5의 정적 정책도 여기로 합친다. 옮길 수 있는 규칙은 oxlint 사용자 규칙으로 만든다. |
| G3 렌더 | 게이트에서 없앤다. 계산된 스타일 비교는 G2와 겹친다. axe 접근성, 키보드 동작, 동작 줄이기 검사(G5 런타임)는 게이트가 아닌 일반 단위 시험으로 다시 쓴다. |
| G4 시각 비교 | 없앤다. 기준 이미지(`baselines/`)와 `gated.json`을 지운다. 릴리즈 직전에 문서 사이트 화면을 찍어 이전 릴리즈와 비교하는 스크립트는 검사가 아닌 참고 보고서로만 둔다. |
| G5 정책 | 정적 정책은 G2로, 런타임 정책은 G3의 단위 시험으로 나눠 옮긴다. |
| G6 패키징 | 컴포넌트마다 돌지 않는다. 5단계에서 패키지 단위 검사(의존성 허용 목록, export, SSR 렌더, publint, attw)로 옮긴다. |

- 순서: G2 원칙 규칙을 먼저 만든다. 2단계에서 이 규칙이 실패하는 곳을 고쳐 나가면, 2단계의 끝 상태를 사람이 세지 않고 검사로 확인할 수 있다.
- 바뀐 검사는 모두 PR마다 돌 수 있을 만큼 가볍게 만든다. 전체를 따로 수동으로 돌리는 검사는 릴리즈 직전 시각 보고서 하나만 남는다.
- 끝 상태: `pnpm check`(이름은 정한다) 하나가 G0, G2, 단위 시험을 돌고, 컴포넌트 단위 게이트와 승인 잠금이 없다.

### 3단계: 중복 코드 정리

2단계에서 tone과 shadow가 빠진 뒤에 해야 공용 맵이 단순해진다.

- radius, shadow, size 맵을 `lib/common-props.ts`의 공용 정의로 모은다. 컴포넌트는 공용 맵을 쓰고, 다른 점만 덧붙인다.
- 입력칸 면(solid, outline, soft, subtle, ghost와 크기)을 `lib/field-face.ts` 하나로 모으고 8개 입력 컴포넌트가 함께 쓴다.
- number-field 안의 훅을 `hooks/`로 옮긴다. `use-hex-field`는 쓰임에 맞는 이름으로 바꾼다.
- 지운 컴포넌트 이름이 남은 곳(icon-button 스펙의 kind-tile 등)을 정리한다.
- 끝 상태: 같은 맵 정의가 두 곳 이상에 없고, 화면 결과는 바뀌지 않는다. 바뀌지 않았다는 것은 문서 사이트 화면을 고치기 전과 뒤로 찍어 비교해 확인한다.

### 4단계: 저장소 정리

- 외부 강제 의존을 끊는다. 저장소를 받은 사람이 Node와 pnpm만으로 설치, 검사, 시험, 문서 사이트를 돌릴 수 있어야 한다.
  - 공개 명령의 정본은 `package.json` scripts로 둔다. justfile은 남기더라도 pnpm scripts를 부르는 얇은 별칭만 두고, `ws.just` import는 `import?`로 없어도 도는지 확인한다. `ws check`, `secrets`, `ws on`은 공개 명령에서 뺀다.
  - `scripts/guard.sh`는 저장소에서 뺀다. 메모리 상한이 필요한 개인 기기에서는 저장소 밖(dotfiles)에서 감싸 부른다.
  - lefthook은 gitleaks와 lint, format 같은 저장소 안 도구만 부른다. `ws check`는 뺀다.
  - CI는 dotfiles를 내려받지 않고, 공개 action과 `pnpm install`만으로 돈다. `DOTFILES_TOKEN`을 쓰지 않는다.
  - `.env.example`은 저장소 코드가 읽는 변수만 영어 주석으로 적는다. `ws-check-ignore` 표식과 `just secret-add` 안내는 뺀다.
  - `.mise.toml`은 선택 사항으로 두고, Node와 pnpm 버전은 `package.json`의 `engines`, `packageManager`가 정본이다.
  - CLAUDE.md와 `skills/caustic/`은 라이브러리를 쓰는 에이전트용 내용만 남긴다. 개인 작업 흐름(verify-merge, 기기 규칙)은 저장소 밖 개인 설정으로 옮긴다.
- 코드 주석, fixture, 카탈로그에서 Fresnel을 근거로 적은 곳을 범용 설명으로 바꾼다. fixture 예시 값(명령, 경로)도 특정 제품 이름을 쓰지 않는다.
- 검사 개편으로 쓰지 않게 된 `gated.json`, `locks.json`, `baselines/`, 게이트 기록 도구를 지운다(오너 확인 뒤).
- 카탈로그 항목이 없는 6개에 항목을 쓰고 `catalog:check`를 통과시킨다.
- `fresnel-ds`를 `main`에 합치고, 원격 브랜치 15개 가운데 합쳐진 것을 지운다.
- 끝 상태: `main`이 최신이고, 저장소에 지운 컴포넌트와 쓰지 않는 검사 기록이 남아 있지 않다.

### 5단계: 패키징

- `@caustic/react`, `@caustic/tokens`를 빌드해 `dist`(ESM과 `.d.ts`)로 내보낸다. `files`, `exports`, `sideEffects`를 정리하고 버전을 매긴다.
- CSS는 쓰는 쪽이 Tailwind 4로 컴파일한다(결정 2). `@source`가 `dist`를 읽게 한다.
- 자체 레지스트리를 만든다(결정 6). 106개 컴포넌트와 lib, hooks, 토큰 CSS, recipes를 Caustic 항목 JSON으로 빌드하고, 문서 사이트의 `/registry/`에서 내보낸다.
- CLI에 `init`, `add`, `diff`, `update`를 더하고, `caustic check`가 앱에 복사된 Caustic 파일도 검사하게 한다.
- 빈 Next.js 앱과 빈 Vite 앱에 아무 컴포넌트나 골라 `caustic add`로 설치해 타입 검사와 렌더가 되는지 확인하는 시험을 CI에 넣는다.
- `lucide-react`를 devDependencies로 옮긴다. `react`, `react-dom`은 peer로 둔다.
- Fresnel의 TS 7 설정(`exactOptionalPropertyTypes`, `isolatedDeclarations`)으로 Caustic을 검사해 통과시킨다. Caustic도 같은 설정으로 올린다.
- LICENSE, 루트 README(설치, 쓰는 법, 패키지 구성), CHANGELOG를 쓰고 changesets를 들인다.
- CI를 개인 도구 없이 돌게 바꾼다: PR마다 typecheck, lint, 개편한 검사(G0, G2, 단위 시험), catalog:check. 수동으로 남는 것은 릴리즈 직전 시각 보고서뿐이다.
- 문서 사이트를 정적 배포한다.
- 끝 상태: 빈 프로젝트에서 npm 패키지로도, `caustic add`로도 README대로 컴포넌트 하나를 그릴 수 있다.

### 6단계: 문서 정리

- PLAN.md, PLAN-agent-catalog.md, PLAN-color-language-phase2.md, PROPOSAL 2개는 지운다. 내용은 git 기록에 남는다. PLAN-motion.md는 살아 있는 결정만 FOUNDATION으로 옮기고 지운다.
- COMPONENT-GROUPS.md는 검토 기록이므로 `docs/history/review-2026-11.md`로 옮기고, 결정만 PRINCIPLES.md에 남긴다.
- 문서 앱에 원칙, 디자인 언어, 설치, 변경 기록 페이지를 더하고, agents 페이지의 숫자를 카탈로그에서 읽게 바꾼다.
- `skills/caustic/` 참조 문서를 원칙과 새 prop에 맞춘다.
- PLAN-release.md도 루트에서 뺀다. 저장소에는 영어 문서만 남는다.
- 끝 상태: 루트에는 README, CONTRIBUTING, PRINCIPLES, FOUNDATION, CHANGELOG, LICENSE, CLAUDE.md만 남는다.

### 7단계: 1.0 릴리즈와 Fresnel 연결

- 1.0.0으로 버전을 매기고 태그를 단다.
- Fresnel 소스 교체는 별도 계획으로 진행한다. 이 계획에서는 submodule을 새 태그로 올렸을 때 Fresnel 빌드가 깨지는 곳의 목록만 만든다.

### 에이전트 컨텍스트 트랙 (2단계부터 병렬)

코딩 에이전트가 Caustic을 찾고, 고르고, 확인하고, 응용할 수 있게 만든다. 근거는 [docs/research/llm-context-2026-11.md](docs/research/llm-context-2026-11.md)(기존 라이브러리)와 [docs/research/llm-context-new-libraries-2026-11.md](docs/research/llm-context-new-libraries-2026-11.md)(최신 라이브러리)다.

지금 Caustic에는 catalog.json과 llms.txt, `caustic find/show/check/init`, 에이전트 스킬, 구조화된 스펙이 있다. 용도로 컴포넌트를 고르는 기능(roles, consider, 순위 매긴 find)과 `check`는 조사한 라이브러리보다 앞서 있다. 빠진 것은 전달 경로(컴포넌트별 마크다운, MCP, 설정 명령)와 토큰 값, 생성 품질 측정이다.

| 순서 | 할 일 | 따르는 사례 | 노력 |
|---|---|---|---|
| A1 | 카탈로그에서 컴포넌트별 `.md`와 `llms-full.txt`, 용도별 묶음을 만든다. 문서 사이트가 같은 파일을 내주고, `Accept: text/markdown` 요청에 마크다운을 돌려준다. llms.txt 머리에 "에이전트에게" 안내(먼저 읽을 것, 이름을 추측하지 말 것, 언제 쓰지 말 것)를 넣는다. | llmstxt.org, MUI, Mantine, HeroUI, Chakra | S~M |
| A2 | `caustic prompt <id\|recipe>`: 설치 경로, 프로젝트에 맞추는 규칙, 바꾸면 안 되는 것, 점검 목록, 소스를 담은 통합 프롬프트를 만든다. 문서 페이지의 "Copy prompt" 단추도 같은 생성기를 쓴다. | Aceternity, React Bits | S |
| A3 | `caustic info --json`(또는 `doctor`): 설치된 버전, 토큰, 스킬 버전과 digest를 알려 주고, 스킬이 코드를 쓰기 전에 먼저 부른다. | shadcn `info`, Agent Skills Discovery | S |
| A4 | `caustic init --client claude\|agents\|cursor`: AGENTS.md나 CLAUDE.md 블록과 MCP 설정을 프로젝트에 써 준다. | Ant `setup --client`, HeroUI, Figma rules | S |
| A5 | 카탈로그와 CLI 위에 얇은 로컬 MCP 서버를 올린다: 목록, 검색, 컴포넌트 정보, 예시, 토큰, check, prompt, plan. | MUI, Chakra, Primer, Ant, Nuxt UI | M |
| A6 | `caustic plan "<요구 문장>"`: recipe와 find를 묶어 화면 구성안을 돌려준다. | shadcn.io `plan_page`, 21st | M |
| A7 | 의미 토큰(surface, text, border 등)마다 밝은 화면과 어두운 화면의 값, 쓰는 곳을 카탈로그와 `caustic tokens --values`에 싣고, 사양을 따르는 `DESIGN.md`를 쓴다. 이미 DTCG 형태인 `tokens.*.json`에는 의미 토큰과 `$description`만 더한다. DTCG 교환은 디자인 도구와 토큰을 맞출 일이 생길 때 다시 본다. | Ant `design.md`, Google DESIGN.md | M |
| A8 | `check`에 모션과 접근성 규칙을 더한다. 스펙의 시험 시나리오로 실제 화면 접근성 검사를 돌린다. | Atlassian, Storybook, Animate UI | L |
| A9 | 평가 묶음: 요구 문장 20개쯤으로 에이전트가 만든 화면을 `check`로 채점해, 컨텍스트를 바꿀 때마다 비교한다. | 공개 사례 없음 | L |

- A1~A4는 새 데이터 없이 catalog.json에서 만들 수 있어 한 묶음으로 진행한다. A5는 그 위에 올린다.
- 원칙 문서(PRINCIPLES.md)의 "고르는 법"과 "확인하는 법"을 A1의 마크다운과 A2의 프롬프트가 그대로 싣는다. 그래서 1단계 재작성이 끝난 뒤 시작한다.
- Open in v0/ChatGPT 같은 외부 생성 링크는 두지 않는다. 프로젝트 맥락이 외부 서비스로 나가기 때문이다.

## 3. 오너가 정할 것

1. **배포 방식.** 결정(11-28): npm으로 빌드 결과를 배포하고, Fresnel은 submodule 대신 버전으로 받는다. 레지스트리도 함께 낸다(결정 6).
   - 권장: npm(또는 GitHub Packages)으로 빌드 결과를 배포하고, Fresnel은 submodule 대신 버전으로 받는다.
   - 다른 길: 지금처럼 submodule로 소스를 받고, 태그만 매긴다.
2. **CSS.** 결정(11-28): 쓰는 쪽이 Tailwind 4로 컴파일하고, `@source`가 `dist`를 읽게 한다.
   - 권장: 지금처럼 쓰는 쪽이 Tailwind 4로 컴파일하되, `@source`가 `dist`를 읽게 한다. Fresnel도 Tailwind 4를 쓰므로 바뀌는 것이 적다.
   - 다른 길: 미리 컴파일한 CSS를 함께 배포한다. Tailwind 없이도 쓸 수 있지만 크기가 커진다.
3. **tone 범위.** 결정(11-28): 상태 컴포넌트와 button, icon-button, chip, checkbox, switch, slider, radio-group은 tone을 남긴다. segmented-control, toggle-group을 포함한 나머지에서는 지운다.
4. **탄성 모션.** 결정(11-28): 받아들인다. `ease-spring-soft` 같은 이징 토큰을 만들고, 직접 조작하는 입력(slider, switch 등)에만 쓴다.
5. **이름.** 결정(11-28): screen-header는 지운다. list-navigation은 nav-list로 바꾼다. settings-list는 아직 정하지 않았다(지금 쓰는 곳이 없다).
6. **배포 모델.** 결정(11-28): 106개 컴포넌트 전부를 npm 라이브러리와 Caustic 자체 레지스트리 두 길로 낸다. shadcn CLI와 그 형식(`components.json`, `registry-item.json`)은 쓰지 않는다. 쓰는 쪽이 컴포넌트마다 고른다.
   - npm: `@caustic/react`를 버전으로 받아 import한다. Fresnel도 submodule 대신 이 길로 받는다.
   - 레지스트리: `npx @caustic/cli add <id…>`가 소스를 앱에 복사한다. 설치 설정은 앱 루트의 `caustic.json` 하나에 둔다(복사할 폴더, import 별칭, Tailwind CSS 진입 파일). `caustic init`이 이 파일을 만든다.
   - 항목 종류는 컴포넌트, 공용 코드(`lib/`, `hooks/`), 토큰 CSS, 화면 구성(recipes) 네 가지다. 항목 형식은 Caustic이 정한다: id, 종류, 파일 목록과 내용, 다른 Caustic 항목 의존, 외부 패키지 의존(Radix, cva), 원본 버전과 파일별 해시.
   - 받은 항목이 다른 Caustic 컴포넌트를 쓰면 그 항목도 함께 복사한다(composer를 받으면 button, icon-button 등도 같이 온다). 이미 받은 항목은 건너뛴다. 외부 패키지는 앱의 패키지 관리자로 설치한다.
   - 두 길의 소스는 하나다. 레지스트리 항목은 `packages/react/src/components/`에서 빌드 때 만들고, 문서 사이트의 `/registry/`에서 정적 JSON으로 내보낸다. 카탈로그 빌드와 같은 단계에서 만들어 두 결과의 버전이 늘 같다.
   - import 경로: 빌드가 패키지 안의 상대 경로를 `caustic.json`의 별칭으로 바꿔 쓴다. 바꾼 결과가 타입 검사를 통과하는지 빈 앱에 설치해 확인한다.
   - 복사본 관리: `caustic.json`에 받은 항목과 원본 버전, 파일 해시를 기록한다. `caustic diff <id>`는 복사본이 원본과 달라진 곳을 보여 주고, `caustic update <id>`는 앱에서 고치지 않은 파일만 새 버전으로 바꾸고 고친 파일은 차이를 보여 준다. `caustic check`는 복사된 파일도 G2 정적 규칙으로 검사한다.
   - 카탈로그, llms.txt, MCP는 항목마다 두 설치 방법(npm import, `caustic add`)을 함께 적는다.

## 4. 진행 방식

- 순서: 1단계, 코드 품질 도구와 검사 개편, 2단계, 3단계, 4단계, 5단계와 6단계(병렬), 7단계. 에이전트 컨텍스트 트랙은 2단계부터 함께 간다.
- 1단계는 메인 세션이 쓰고 오너 검토를 받는다.
- 2, 3단계는 컴포넌트 묶음별 트랙으로 병렬 진행하고, 지금처럼 검토표로 확인받는다.
- 검사 개편 전의 게이트와 spec 승인, 4단계의 병합, CI는 오너가 돌리거나 요청할 때만 한다.
- 5, 6단계는 파일이 겹치지 않으므로 병렬로 진행할 수 있다.

## 5. 최종 산출물

3절의 결정(npm 배포와 자체 레지스트리, 쓰는 쪽이 Tailwind 4로 컴파일)을 기준으로 적었다.

### 5.1 패키지

| 패키지 | 배포 | 쓰는 사람 | 담는 것 |
|---|---|---|---|
| `@caustic/tokens` | 공개 | 앱 | `dist/caustic.css`(CSS 변수), `dist/theme.css`(Tailwind 4 `@theme`), `dist/fonts.css`와 글꼴, `dist/tokens.mjs`와 `.d.ts`, `dist/tokens.{core,light,dark}.json`(DTCG 형태, 의미 토큰과 설명 포함) |
| `@caustic/react` | 공개 | 앱 | `dist/index.js`와 `.d.ts`(ESM), `dist/icons`, `styles.css`(`@source`가 `dist`를 읽음), `ICONS-NOTICE.md`. 픽스처는 싣지 않는다. |
| `@caustic/catalog` | 공개 | 에이전트, CLI | `dist/catalog.json`, `dist/llms.txt`, `dist/llms-full.txt`, `dist/components/<id>.md`, `dist/roles/<role>.md`, `dist/recipes/<id>.md`, `dist/DESIGN.md`, `dist/tokens.md`, 타입이 있는 조회 API |
| `@caustic/cli` | 공개 | 에이전트, 개발자 | `caustic` 명령: `find`, `show`, `roles`, `recipes`, `tokens --values`, `check`, `prompt`, `plan`, `info`, `init`(`caustic.json`과 `--client` 설정), `add`, `diff`, `update`(레지스트리), `mcp`(로컬 MCP 서버). 에이전트 스킬 `skills/caustic`을 함께 싣는다. |
| `@caustic/gateway` | 비공개 | 저장소 안 | 검사 도구(G0 기반, G2 정적 소스, 릴리즈 시각 보고서), 레지스트리 항목 JSON 생성 |

- MCP 서버는 따로 패키지를 만들지 않고 `caustic mcp`로 띄운다. 설정은 `caustic init --client`가 써 준다.
- 버전은 changesets로 관리하고, 패키지마다 `CHANGELOG.md`를 둔다. 네 공개 패키지는 같은 버전으로 함께 올린다.

### 5.2 에이전트가 받는 것

| 경로 | 무엇을 얻는가 |
|---|---|
| `llms.txt` (패키지와 문서 사이트) | 에이전트 안내, 고르는 순서, 컴포넌트와 용도의 색인, 각 `.md`로 가는 링크 |
| `components/<id>.md` | 한 컴포넌트의 용도, 쓰지 말아야 할 때, 대안, props, 슬롯, 예시, 확인할 것 |
| `llms-full.txt` | 위 전부를 한 파일로. 컨텍스트가 넉넉한 에이전트용 |
| `DESIGN.md` | 디자인 언어 요약(토큰 값, 쓰는 곳, 하지 말 것) |
| `caustic find/show/plan/prompt` | 상황에서 컴포넌트로, 컴포넌트에서 설치와 응용 프롬프트로 |
| `/registry/<id>.json`, `caustic add` | 컴포넌트 소스를 앱에 복사해 직접 고쳐 쓰는 길 |
| `caustic check` | 만든 화면이 규칙을 지켰는지 검사 |
| `caustic mcp` | 위 기능을 MCP 도구로 |
| `skills/caustic` | 위 순서대로 일하게 하는 스킬 |

### 5.3 문서 사이트

- 컴포넌트 페이지: 지금 구성(Playground, Variants & sizes, Examples, Anatomy, Keyboard, For agents)에 "Copy prompt" 단추와 `.md` 링크를 더한다.
- 새 페이지: 시작하기(설치, 설정, Tailwind 연결), 원칙(PRINCIPLES), 디자인 언어(FOUNDATION), 에이전트(llms.txt, MCP, 스킬 안내), 변경 기록.
- 정적 사이트로 배포하고, 같은 주소에서 `llms.txt`, `components/<id>.md`, 레지스트리 `/registry/<id>.json`을 내준다.
- 컴포넌트 페이지마다 두 설치 방법(npm import, `caustic add <id>`)을 함께 보여 준다.

### 5.4 디렉터리

```text
caustic/
├── README.md              # 설치, 쓰는 법, 패키지 구성
├── PRINCIPLES.md          # 쓰는 원칙과 만드는 원칙
├── FOUNDATION.md          # 디자인 언어(토큰의 뜻과 값)
├── DESIGN.md              # 생성: 토큰 값과 디자인 요약(Google DESIGN.md 사양)
├── CONTRIBUTING.md        # 구현 규칙, 검사
├── LICENSE
├── AGENTS.md              # 이 저장소에서 일하는 에이전트용(CLAUDE.md는 이 파일을 가리킴)
├── .changeset/
├── .github/workflows/     # PR 검사(typecheck, lint, G0, G2, 시험, catalog, 설치 시험), 릴리즈, 문서와 레지스트리 배포
├── apps/
│   └── docs/              # 문서 사이트
├── packages/
│   ├── tokens/            # 공개
│   │   ├── src/tokens.mjs, build.mjs
│   │   ├── fonts/
│   │   └── dist/
│   ├── react/             # 공개
│   │   ├── src/
│   │   │   ├── components/<id>/   # <id>.tsx, <id>.variants.ts, <id>.fixture.tsx, index.ts
│   │   │   ├── hooks/
│   │   │   ├── icons/
│   │   │   ├── effects/
│   │   │   └── lib/               # common-props.ts(공용 radius, shadow, size), field-face.ts
│   │   ├── tests/
│   │   └── dist/
│   ├── catalog/           # 공개
│   │   ├── src/entries/, recipes/, roles.ts, schema.ts, build.ts
│   │   └── dist/
│   ├── cli/               # 공개
│   │   ├── src/           # find, show, check, prompt, plan, info, init, add, diff, update, mcp
│   │   └── tests/
│   └── gateway/           # 비공개: 검사 도구, 레지스트리 항목 빌드
├── skills/
│   └── caustic/           # SKILL.md, reference/*.md
├── docs/
│   ├── research/          # 조사 기록(LLM 컨텍스트, 분류와 축)
│   └── history/           # 지난 계획, 제안, 검토 기록
└── scripts/
```

- 루트에서 없어지는 것: `PLAN.md`, `PLAN-agent-catalog.md`, `PLAN-color-language-phase2.md`, `PLAN-motion.md`, `PROPOSAL-color-language.md`, `PROPOSAL-visual-cleanup.md`(지움, git 기록에 남음), `COMPONENT-GROUPS.md`(`docs/history/`로 옮김). 이 계획 문서(한국어)는 저장소 밖으로 옮긴다. `docs/history/`에는 영어 기록만 둔다.
- 개인 도구(`ws`, `guard.sh`, dotfiles 비밀)에 기대는 곳은 4단계에서 모두 뺀다. 저장소 안에는 Node와 pnpm만으로 도는 명령만 남는다.
