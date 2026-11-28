# Caustic 디자인 원칙

Caustic 컴포넌트를 설계하고, 만들고, 검토할 때 지키는 원칙이다. 8차까지의 컴포넌트 검토에서 오너가 내린 판단을 모아 18개 규칙과 컴포넌트 성격 6가지로 정리했다. 색, 글, 간격, 모션 같은 값의 정의는 [FOUNDATION.md](FOUNDATION.md)에, 코드를 쓰는 방법은 [CONTRIBUTING.md](CONTRIBUTING.md)에 있다. 이 문서는 "무엇을 두고 무엇을 두지 않는가"를 다룬다.

## 1. 쓰는 법

| 읽는 사람 | 이 문서에서 쓰는 곳 |
|---|---|
| 디자이너 | 2절로 컴포넌트의 성격을 정하고, 3절 규칙으로 축과 값을 고른다. |
| 구현하는 사람과 에이전트 | 코드를 쓰기 전에 2절에서 자기 컴포넌트가 가질 수 있는 축을 확인한다. 끝낸 뒤 6절 점검표를 스스로 통과시킨다. |
| 검토하는 사람 | 6절 점검표를 컴포넌트마다 묻는다. 실패한 항목은 해당 규칙 번호를 붙여 돌려보낸다. |

- 규칙은 오너가 검토에서 내린 결정이다. 규칙과 컴포넌트 코드가 다르면 코드를 규칙에 맞춘다. 규칙이 틀렸다고 생각되면 고치지 말고 근거와 함께 보고한다.
- 판단이 서지 않는 항목은 `[결정 필요: <번호>]`로 적었다. 번호는 [PLAN-release.md](PLAN-release.md) 3절의 오너 결정 번호다. 결정이 나기 전에는 그 항목을 추측으로 정하지 않는다.
- 예시는 실제 검토에서 바뀐 컴포넌트다. 검토 기록은 [COMPONENT-GROUPS.md](COMPONENT-GROUPS.md)에 있다.

## 2. 컴포넌트의 성격

오너는 컴포넌트를 성격으로 판단한다. 먼저 성격을 정하고, 그 성격이 가진 축만 남긴다.

### 2.1 성격과 축

| 성격 | 하는 일 | 가지는 축 | 가지지 않는 축 |
|---|---|---|---|
| 그래픽 | 모양 하나를 그린다. 점, 체크, 분류 표지처럼 글 없이 뜻을 전한다. | 모양, 크기, `currentColor` 색 | 상태, variant, 배치. 진짜 그래픽은 `packages/react/src/icons/`에 두고 컴포넌트로 만들지 않는다. |
| 레이아웃 | 구조와 리듬을 만든다. 행 높이, 간격, 들여쓰기, 글 단계를 정한다. | 구조, 리듬(`size`, `gap`, `orientation`, `placement`), 글 단계. `variant`는 선 세기처럼 구조가 필요한 만큼만 | `tone`, 구조에 필요 없는 장식(면, 채움, 그림자) |
| 입력 컨트롤 | 사람이 조작해 값을 바꾼다. | 조작하는 면의 모양(`variant`, `radius`, `size`는 그 면에만 적용), 모든 상태를 정확히 보이기. `tone`은 `[결정 필요: 3]` | 컨트롤 면이 아닌 것을 꾸미는 prop |
| 상태 또는 피드백 | 일어난 일이나 지금 상태를 알린다. | `tone`, 모양이 실제로 바뀌는 공통 `variant` | 뜻 없는 배치 축과 variant 축 |
| 오버레이 | 다른 내용 위에 떠서 기준 요소에 붙거나 화면을 가린다. | 자리에 맞는 안쪽 배치, 시간과 움직임, `shadow` | 아무도 쓰지 않는 위치 prop |
| 디자인 단위 | Fresnel 화면 하나를 그대로 옮긴 컴포넌트다. 디자인 하나가 컴포넌트 하나다. | 그 디자인이 실제로 가진 prop | 서로 다른 디자인 여럿을 variant로 접어 넣기 |

### 2.2 성격을 정하는 순서

위에서부터 처음 "예"가 나오는 곳이 성격이다.

1. 사람이 값을 바꾸거나 동작을 일으키는가. 예: 입력 컨트롤.
2. 다른 내용 위에 뜨는가, 기준 요소에 붙어 열리고 닫히는가. 예: 오버레이.
3. 일어난 일이나 상태(성공, 경고, 진행, 비어 있음)를 알리는 것이 존재 이유인가. 예: 상태 또는 피드백.
4. Fresnel의 실제 화면 한 장면을 옮긴 것이어서 안의 구성이 정해져 있는가. 예: 디자인 단위.
5. 글 없이 모양만으로 뜻을 전하는가. 예: 그래픽.
6. 나머지, 곧 다른 것을 담고 배치하는 틀이다. 예: 레이아웃.

두 성격에 걸치면 더 위에 있는 성격으로 보고 `[불확실]`로 표시한다. 한 컴포넌트가 두 성격의 일을 하고 있다면 둘로 나눌 신호다(규칙 5).

### 2.3 현재 컴포넌트의 성격

`packages/react/src/components`의 106개 컴포넌트를 모두 한 성격에 넣었다. 분류는 컴포넌트 이름, 스펙의 `purpose`, 검토 기록을 읽고 내가 정했다. `[불확실]`은 두 성격에 걸쳐서 오너 확인이 필요하다.

| 성격 | 개수 | 컴포넌트 |
|---|---|---|
| 그래픽 | 4 | `avatar`, `kbd`, `skeleton`, `shimmer-text` (넷 모두 `[불확실]`: 글이나 이미지를 함께 싣는다. 순수 그래픽은 이미 `icons/`로 옮겼다) |
| 레이아웃 | 20 | `accordion`, `breadcrumb`, `button-group`, `caption`, `list`, `list-description`, `list-navigation`, `list-row-button`, `pagination`, `resize-handle`, `screen-header`, `scroll-area`, `section-header`, `separator`, `settings-list`, `side-panel`, `stepper`, `table`, `tabs`, `timeline` |
| 입력 컨트롤 | 41 | `alignment-pad`, `angle-dial`, `auto-layout`, `button`, `calendar`, `channel-slider`, `checkbox`, `chip`, `choice-group`, `choice-tiles`, `color-picker`, `color-well`, `combobox`, `composer`, `constraints-control`, `corner-radius`, `date-picker`, `easing-curve`, `field`, `file-upload`, `font-options`, `gradient-editor`, `grid-tracks`, `icon-button`, `input`, `number-field`, `number-stepper`, `otp-input`, `paint-well`, `picker-trigger`, `position-size`, `radio-group`, `segmented-control`, `select`, `slider`, `stroke-editor`, `switch`, `tag-input`, `text-properties`, `textarea`, `toggle-group` |
| 상태 또는 피드백 | 6 | `alert`, `badge`, `empty-state`, `loading-indicator`, `progress`, `toast` |
| 오버레이 | 7 | `command-palette`, `dialog`, `floating-bar`, `menu`, `popover`, `sheet`, `tooltip` |
| 디자인 단위 | 28 | `activity-tree`, `agent-request`, `alias-chain`, `app-tile`, `canvas-comment`, `canvas-guide`, `canvas-ruler`, `canvas-selection`, `card`, `change-detail`, `code-diff`, `color-tile`, `context-analytics`, `copy-line`, `frame-label`, `inspector-bindings`, `layer-tree`, `message`, `policy-findings`, `property-stack`, `reading-order`, `stack-row`, `system-row`, `theme-gallery`, `thinking`, `token-diff`, `tool-call`, `well-card` |

합계는 4 + 20 + 41 + 6 + 7 + 28 = 106이다.

성격이 갈리는 컴포넌트와 이유는 다음과 같다.

| 컴포넌트 | 후보 성격 | 걸리는 이유 |
|---|---|---|
| `chip` | 입력 컨트롤 또는 상태 | 필터, 토글, 지우기 단추로 쓰면 컨트롤이고, 정적 표지로 쓰면 `badge`와 겹친다. 계획 문서는 컨트롤로 본다. |
| `toast` | 상태 또는 오버레이 | 떠올랐다 사라지는 알림이다. 알림이 존재 이유이므로 상태로 두었다. 그림자는 오버레이처럼 허용한다. |
| `floating-bar` | 오버레이 또는 레이아웃 | 캔버스 위에 뜨는 막대지만 안은 도구 줄이다. |
| `policy-findings`, `context-analytics` | 상태 또는 디자인 단위 | 상태를 알리지만 구성이 정해진 Fresnel 화면이다. |
| `canvas-comment`, `canvas-guide`, `canvas-ruler`, `canvas-selection`, `frame-label` | 디자인 단위 또는 규칙 14 후보 | 캔버스 편집기에만 쓰는 부품이다. Fresnel 제품 화면은 쓰지 않는다. 지울지는 정해지지 않았다. |
| `layer-tree`, `property-stack`, `stack-row`, `reading-order`, `activity-tree` | 디자인 단위 또는 레이아웃 | 행 목록이지만 행의 구성이 정해진 화면 단위다. 규칙 16(행 prop과 컨테이너 prop 분리)의 대상이다. |
| `composer` | 입력 컨트롤 또는 디자인 단위 | Fresnel 입력창 하나를 그대로 옮겼다. 조작이 중심이라 입력 컨트롤에 두었다. |
| `copy-line` | 디자인 단위 또는 입력 컨트롤 | 한 줄을 복사하는 표시다. 값을 바꾸지 않는다. |
| `button-group` | 레이아웃 또는 입력 컨트롤 | 단추를 묶는 틀이다. 값을 직접 바꾸지 않는다. |
| `list-navigation`, `screen-header`, `settings-list` | 레이아웃 | 성격은 레이아웃이지만 이름과 존폐가 정해지지 않았다. `[결정 필요: 5]` |

## 3. 규칙 18개

각 규칙은 규칙, 이유, 실제 예, 점검 방법 순서로 적었다. 점검 명령은 저장소 루트에서 돌린다. `grep`으로 닫히지 않는 규칙은 눈으로 보는 검토 질문을 적었다.

### 3.1 디자인의 수

**규칙 1. 기본 디자인은 하나다.**
variant는 의미 있게 다른 몇 개만 남긴다. 오너가 남길 것을 지목하면 정확히 그것만 남긴다.
- 이유: 선택지가 많으면 화면마다 다르게 쓰이고, 어느 것이 기본인지 알 수 없어진다.
- 예: `composer`를 Fresnel 입력창으로 다시 만들면서 `tone`, `variant`, `radius`, `shadow`, `size`, `modes`, `usage`를 모두 지우고 디자인 하나만 남겼다. `position-size`도 꾸밈 prop을 모두 지웠다. `switch`는 variant를 solid, subtle, outline 셋으로 정했다.
- 점검: 스펙의 `variants` 값 수를 센다. 값마다 화면에서 구분되는지 `fixture`의 `variants` 예시로 본다.

**규칙 2. 축의 값마다 눈에 보이는 차이가 있어야 한다.**
같은 모양으로 그려지는 크기는 버그다. 크기마다 글 단계를 포함해 실제 단계를 두거나, 그 크기를 지운다.
- 이유: 값이 있는데 차이가 없으면 쓰는 사람이 고를 근거가 없다.
- 예: `loading-indicator` 링이 xs 12, sm 14, md 20으로 비슷해서 16, 20, 24, 32로 키웠다(구슬 `DotOrb`에 24와 32를 더했다). `choice-tiles`는 크기마다 제목과 부제 글을 한 단계씩 올렸다(xs 12 또는 11, sm 13 또는 11, md 15 또는 12, lg 17 또는 13).
- 점검: `fixture`의 `sizes` 예시를 그리고 크기마다 높이와 글 크기를 잰다. 두 크기에서 같은 값이 나오면 실패다.

**규칙 3. variant는 모양만 정한다.**
구조에 관한 선택(벽에 붙는가 떠 있는가, 위치, 여백, 높이 그림자)은 variant가 아니라 별도 prop이다.
- 이유: variant에 구조가 섞이면 값이 조합 폭발을 일으키고 다른 축과 겹친다.
- 예: `separator`의 `variant`는 선 세기(solid, soft, outline)만 남기고, 선 양옆 여백은 `spacing` prop으로 분리했다. `side-panel`은 `preset`을 지우고 너비를 `width`, `defaultWidth`로 정한다.
- 점검: `variants`의 값 이름에 `floating`, `attached`, `compact`처럼 구조를 가리키는 말이 있는지 본다. `grep -nE "(floating|attached|compact|inline)" packages/react/src/components/*/*.variants.ts`

**규칙 4. 상태는 variant와 tone이 달라도 같게 보인다.**
- 이유: 켜짐, 선택, 오류 같은 상태는 사람이 읽는 신호다. 면이 바뀌어도 신호는 같아야 한다.
- 예: `otp-input`의 `invalid`는 variant의 바탕을 그대로 두고 테두리만 danger로 바꾼다. `switch`의 손잡이는 variant와 tone이 달라도 모양이 같다.
- 점검: `fixture`의 `states` 예시를 variant마다 나란히 놓고 본다. 상태 신호(손잡이, 체크, 선택 윤곽)의 모양이 같아야 한다.

**규칙 5. 다른 동작이나 모드는 다른 컴포넌트다.**
플래그로 접지 않는다. 거의 같은 컴포넌트는 합친다.
- 이유: 한 컴포넌트가 두 동작을 맡으면 prop이 서로 조건부가 되고 문서화가 어려워진다.
- 예: `number-field`에서 `appearance="stepper"`를 `number-stepper`로 나눴다. `progress`에서 값을 모르는 진행을 `loading-indicator`로 나눴다. 반대로 `meter`는 `progress`(`kind="meter"`)로 합쳤다.
- 점검: 한 prop이 켜지면 다른 prop이 무의미해지는 짝이 있는지 본다. `required if`, `only when`이라는 주석이 prop 설명에 있으면 의심한다.

### 3.2 prop

**규칙 6. 눈에 보이는 변화가 없는 내용용 prop은 지운다.**
- 이유: 모양을 바꾸지 않는 prop은 API만 넓히고 쓰임을 흐린다.
- 예: `card`의 `eyebrow`(`CardEyebrow`)와 `tone`을 지웠다. `message`는 `author`와 장식용 `tone`이 없다.
- 점검: prop이 variants나 클래스, `data-*`에 닿는지 본다. 어디에도 안 닿으면 지운다.

**규칙 7. 리듬에는 조절 prop이 있다.**
목록, 타임라인, 스테퍼는 항목 사이 간격을 `gap`류 prop으로 조절한다. 이름은 무엇의 간격인지 말한다.
- 이유: 간격이 고정이면 호출하는 쪽이 margin으로 억지로 바꾸게 된다.
- 예: `stepper`의 `stepGap`, `alias-chain`의 `gap`(auto, none, xs, sm, md, lg, xl), `separator`의 `spacing`, `file-upload`의 `gap`.
- 점검: 항목을 나열하는 컴포넌트가 `gap` 계열 prop을 가지는지 본다. FOUNDATION D8 `gap` 값 집합(`auto`, `none`, `xs`~`xl`)을 따른다.

**규칙 8. 이름은 실제 역할을 말한다.**
- 이유: 이름이 기능을 속이면 사람도 에이전트도 잘못 고른다.
- 예: `field`의 `group`을 `multiControl`로 바꿨다(컨트롤 여럿을 한 라벨로 묶을 때). `kind-tile`은 `IconButton`으로 대체했다. 채팅 입력은 `textarea`가 아니라 `composer`가 맡는다.
- 점검: 이름만 보고 하는 일을 설명할 수 있는지 묻는다. 카탈로그 `intent` 한 문장과 이름이 어긋나면 이름을 의심한다. 이름이 정해지지 않은 항목은 `list-navigation`, `settings-list`, `screen-header`다. `[결정 필요: 5]`

**규칙 9. Fresnel의 실제 쓰임에 맞춘다.**
간격, 모서리, 글은 토큰만 쓴다. 가운뎃점을 구분자로 쓰지 않는다. 아이콘은 옆 글의 줄에서 가운데에 놓는다.
- 이유: 디자인 시스템의 기준은 제품 화면이다. 줄 높이 때문에 중심이 어긋나는 일이 가장 자주 나는 결함이다.
- 예: `kbd`의 아이콘 상자 높이를 `1lh`(글 줄 높이)로 맞췄고, 아이콘 중심과 글 중심은 모든 크기에서 0.11px 안에서 맞는다. `date-picker`는 일수를 가운뎃점 대신 `picker-trigger`의 `trailing` 자리에 둔다. 현재 남은 위반은 `agent-request`가 앞말과 제목 사이에 가운뎃점을 그리는 한 곳이다(`agent-request.tsx` 140번째 줄).
- 점검: 구분자는 `grep -rn "$(printf '\302\267')" packages/react/src/components --include=*.tsx | grep -v fixture | grep -vE "^\S+:[0-9]+:\s*(//|\*|/\*)"`로 찾는다(주석 줄은 뺀다). 아이콘 정렬은 그린 뒤 확대해서 아이콘 중심과 글 중심을 잰다(4절). 토큰 외 값은 `pnpm gate <id> --only=G2`가 잡는다.

**규칙 10. `tone`은 기본이 아니라 예외다.**
상태나 피드백 컴포넌트(alert, toast, badge, progress, empty-state의 글리프)만 `tone`을 가진다. 컨트롤, 레이아웃, 편집기, 목록, 선택기, 카드는 가지지 않는다. 상태가 행 하나에 속하면 컨테이너의 `tone`이나 variant가 아니라 행 prop이다.
- 이유: 상태 색은 상태만 나타낸다(FOUNDATION 정책 2). 장식으로 쓰이면 색이 신호가 아니게 된다.
- 예: `policy-findings`는 심각도를 행(`PolicyFindingsItem`)의 `severity`로 받는다. `reading-order`의 경고는 행(`ReadingOrderItem`)의 prop이다. `file-upload`의 `uploading`, `done`, `warning`, `error`는 줄마다 `FileUploadItem.status`로 받는다. `tabs`, `side-panel`, `card`, `well-card`에서는 `tone`을 지웠다.
- 점검: `grep -lE "^\s*tone\??:" packages/react/src/components/*/*.tsx`로 `tone` prop을 가진 컴포넌트를 뽑고 허용 목록(상태 컴포넌트)과 비교한다. 현재 36개 파일이 걸리고 상태 컴포넌트를 빼도 많이 남는다(5절). danger 단추처럼 컨트롤에 `tone`을 남길지는 `[결정 필요: 3]`이다.

**규칙 11. `shadow` prop은 떠 있는 컴포넌트에만 둔다.**
오버레이, 시트, 토스트가 대상이다. 그림자가 행이나 부품에 속하면 그 부분에 적용한다.
- 이유: 깊이 표시는 하나다. 놓인 것은 `shadow-edge`, 뜬 것은 높이 그림자다(FOUNDATION 깊이).
- 예: `breadcrumb`에서 `shadow`를 지웠다. 띄운 막대 모양의 그림자는 `variant="solid"`의 일부이지 prop이 아니다. `pagination`과 `button-group`도 `shadow`를 지웠다. 반대로 `date-picker`는 떠 있는 달력 패널에 `shadow`를 더했다.
- 점검: `grep -lE "shadow\??:" packages/react/src/components/*/*.tsx`로 뽑고, 떠 있지 않은 컴포넌트가 있으면 실패다. 현재 19개 파일이 걸린다(5절).

**규칙 12. 코드가 아니면 고정폭 글꼴을 쓰지 않는다.**
부모 글꼴을 따른다.
- 이유: 고정폭 글은 코드와 기계 출력의 신호다. 숫자 칸이나 이름 칸에 쓰면 신호가 흐려진다.
- 예: `stack-row`의 `mono`와 `property-stack` 항목의 `mono`를 지웠다. `grid-tracks`의 번호 글자는 mono 대신 상속 글꼴을 쓴다. `paint-well`의 `hexFieldClass`는 mono를 버리고 `uppercase tabular-nums`가 되었다.
- 점검: `grep -l "font-mono" packages/react/src/components/*/*.ts packages/react/src/components/*/*.tsx | grep -v fixture`. 코드를 보이는 곳(`code-diff`, `token-diff`, `copy-line`의 코드 블록)만 허용한다. 현재 21개 파일이 걸린다(5절).

### 3.3 구조와 Fresnel

**규칙 13. 대화와 에이전트 컴포넌트는 Fresnel의 실제 디자인을 그대로 따른다.**
새로 만들지 않고 Fresnel 소스(읽기 전용 참조)에서 다시 만들거나 덮어쓴다.
- 이유: 대화 화면은 제품의 얼굴이고 이미 다듬어져 있다.
- 예: `composer`(Fresnel `views/composer.tsx`), `thinking`(`convo/thinking-block.tsx`), `tool-call`(`convo/tool-line.tsx`, `call-chip.tsx`)을 Fresnel 화면에서 옮겼다. `message`, `agent-request`, `activity-tree`, `shimmer-text`는 Fresnel과 다른 점만 기록되어 있고 아직 고치지 않았다.
- 점검: Fresnel 화면과 Caustic 예시를 나란히 그려 본다. 다른 곳은 목록으로 적는다.

**규칙 14. 앱 전용 화면이나 한 번 쓰는 편집기는 다듬지 않고 지운다.**
디자인 시스템에는 재사용 부품만 둔다. 레이아웃 기본 부품(`resize-handle`, `separator`, `scroll-area`)은 레이아웃 prop만 가진다.
- 이유: 한 곳에서만 쓰는 부품을 유지하면 시스템이 앱의 사본이 된다.
- 예: 검토 4차(삭제)에서 `inspector-panel`, `export-controls`, `import-panel`, `expression-editor`, `node-graph`, `token-graph` 등 17개를 지웠다. `resize-handle`은 `tone`, `variant`, `radius`, `shadow`, `size`를 지우고 배치와 동작 prop만 남겼다.
- 점검: Fresnel 제품 화면이 import하는지 `grep`으로 본다(`COMPONENT-GROUPS.md`의 active 목록 기준). 호출처가 없고 편집기 하나에만 쓰이면 후보다. 캔버스 부품 5개(2.3 표)가 현재 후보다.

**규칙 15. 다른 컴포넌트가 가진 동작은 거기에 둔다.**
단추는 `Button`을 쓰고, 컨테이너는 자리만 준다. 컨테이너가 동작을 품고 있지 않는다.
- 이유: 한 동작이 두 곳에 있으면 서로 어긋난다.
- 예: `app-tile`에서 `menu`, `menuLabel`, `menuOpen`, `onMenuOpenChange`를 지웠다. 메뉴 열림은 `Menu`가 관리하고, 호출부가 `trailing={<Menu …/>}`로 넣는다. `grid-tracks`는 내장 열 추가 단추를 지우고 `footer` 자리를 열어 `Button`을 놓게 했다.
- 점검: 컨테이너 컴포넌트가 `open`, `onOpenChange`, 단추 문구 prop을 가지는지 본다. 안에서 `<button`을 직접 쓰는지 본다. `grep -n "<button" packages/react/src/components/*/*.tsx`

**규칙 16. 행에 적용되는 prop과 컨테이너에 적용되는 prop을 나눈다.**
- 이유: 한 prop이 어디에 적용되는지 알 수 없으면 쓰는 사람이 추측한다.
- 예: `layer-tree`는 컨테이너 prop(`size`, `variant`, `radius`, `indent`)과 행 prop(`itemId`, `depth`, `selected`, `locked`, `end`, `drop` 등)을 분리했다. `policy-findings`의 `severity`, `reading-order`의 경고, `file-upload`의 `status`도 같은 원칙이다.
- 점검: 컨테이너 prop 목록에 행 하나의 상태를 가리키는 이름(`severity`, `warning`, `status`)이 있는지 본다. 스펙의 props를 루트와 `<Root>*` 부품별로 나눠 적었는지 본다.

**규칙 17. 글과 아이콘은 모든 크기에서 비례한다.**
아이콘이 글보다 커지지 않는다. 작은 크기가 모두 작기만 한 것도 아니다. 크기마다 읽히는지 확인한다.
- 이유: 크기는 높이만이 아니라 글과 아이콘이 함께 바뀌는 단계다.
- 예: `kbd`는 글자 크기와 아이콘 크기를 11, 12, 13, 15px로 맞췄고 `lg`는 글을 `prose`(15)로 올렸다. `paint-well`의 hex와 알파 입력은 같은 글꼴과 단계(xs 12px, sm와 md 13px, lg 15px)를 쓰고 행 높이를 Input(32, 36, 40, 44)에 맞췄다.
- 점검: 크기별로 글 크기와 아이콘 크기를 표로 적어 아이콘이 글 줄 높이보다 큰 곳이 없는지 본다. `fixture`의 `sizes` 예시를 확대해서 본다.

**규칙 18. 디자인 품질은 의도해서 만든다.**
오너가 "디자인 개선"이나 "더 현대적으로"라고 하면, 깔끔한 형태와 헤아린 간격, 입력이면 미세한 상호작용과 움직임을 갖춘 디자인을 만든다. Fresnel의 모양과 다른 Caustic 컴포넌트와 일관되어야 한다(칩은 `Badge`와, 입력은 `Input` 면과).
- 이유: 규칙을 지키기만 해서는 디자인이 좋아지지 않는다.
- 예: `slider`를 얇은 막대와 흰 엄지로 다시 그렸다. 올리면 엄지가 10%, 누르면 25% 커지고 값 말풍선이 뜬다. `color-tile`은 색을 타일 전체 배경으로 하고 글자색을 대비가 큰 쪽으로 자동 선택한다. `otp-input`은 채움, 캐럿, 오류에 짧은 움직임을 줬다.
- 점검: 정해진 항목이 없다. 검토에서 Fresnel 화면과 나란히 놓고 본다. 움직임은 `prefers-reduced-motion`에서 꺼지는지 확인한다. 스프링 같은 넘침을 쓰는 움직임은 `[결정 필요: 4]`이다.

## 4. 화면 정렬 규칙

아이콘과 글, 컴포넌트와 글을 한 줄에 둘 때 줄 높이 때문에 세로 정렬이 어긋나지 않게 한다. Fresnel `AGENTS.md`의 화면 작업 규칙과 같은 내용이다.

| 상황 | 규칙 | 예 |
|---|---|---|
| 아이콘과 글 한 줄 | 아이콘 상자의 높이를 옆 글의 줄 높이와 같게 두고 상자 안 가운데에 둔다. | `body` 13/18 옆 아이콘은 18px 상자 |
| 글이 여러 줄이 될 수 있음 | 아이콘을 첫 줄에 맞춘다(`items-start`와 줄 높이 상자). 여러 줄 묶음에 `items-center`를 쓰지 않는다. | `toast`의 `iconAlign="start"`는 제목 첫 줄에 아이콘을 맞춘다 |
| 높이가 정해진 컨트롤 | 한 줄 글을 컨트롤 높이 안에서 가운데로 맞추고, 줄 높이가 컨트롤 높이를 밀어내지 않게 한다. | 단추, 칩, 입력란, 선택지 행 |
| 크기가 다른 글을 한 줄에 둠 | `items-baseline`으로 기준선을 맞춘다. 아이콘이 섞이면 기준선 대신 첫 줄 상자에 맞춘다. | 제목과 개수 |
| 형제 묶음의 간격 | `gap`으로 띄우고 요소마다 margin을 붙이지 않는다. | |
| 구역 사이 간격 | 한 화면에서 간격 토큰 한 단계로 정하고 섞지 않는다. | |
| 같은 종류의 줄 | 시작선, 기준선, 끝선이 서로 맞는다. 정렬(`align-*`)과 배분(`justify-*`)은 화면마다 정하고 지킨다. | 메뉴 제목은 항목 글이 시작하는 자리에서 시작한다 |

실제 결함 예: `property-stack`의 칠 줄에서 왼쪽 아이콘이 줄 가운데보다 2px 아래로 어긋났다. 불투명도 칸(`NumberField` md 40px)이 줄(36px)보다 커서 격자 줄이 늘어났기 때문이다. 칸 크기를 줄 크기에 맞춰 한 단계씩 낮춰 고쳤다.

점검: 그린 뒤 확대해서 아이콘 중심과 글 중심을 잰다. 같은 줄의 시작선, 기준선, 끝선을 눈금자로 맞춰 본다. 간격이 의미 간격 토큰 목록 밖의 값인지는 `pnpm gate <id> --only=G2`가 잡는다.

## 5. 지금 어긋난 곳

2단계에서 적용할 대상이다. 숫자는 이 문서를 쓴 날 위 점검 명령을 돌려 얻었다. 계획 문서(`PLAN-release.md`)의 숫자(tone 55개, font-mono 19개)와 다른 것은 세는 기준이 다르기 때문이다. 계획 문서는 스펙과 variants까지 넓게 센 것으로 보이고, 아래는 컴포넌트 `.tsx`와 `.ts` 파일의 prop과 클래스 선언만 센 것이다. 기준을 한 가지로 정해 2단계 시작 때 다시 센다.

| 규칙 | 점검 | 현재 |
|---|---|---|
| 10 (tone) | `tone` prop을 선언한 `.tsx` 컴포넌트 | 36개: `accordion`, `agent-request`, `alert`, `badge`, `button`, `checkbox`, `chip`, `choice-group`, `combobox`, `context-analytics`, `empty-state`, `field`, `frame-label`, `icon-button`, `input`, `kbd`, `list-navigation`, `list-row-button`, `loading-indicator`, `menu`, `number-field`, `number-stepper`, `popover`, `progress`, `radio-group`, `screen-header`, `segmented-control`, `select`, `settings-list`, `slider`, `stepper`, `switch`, `tag-input`, `textarea`, `toast`, `toggle-group`. 이 가운데 상태 컴포넌트(`alert`, `badge`, `empty-state`, `loading-indicator`, `progress`, `toast`)는 남는다. |
| 11 (shadow) | `shadow` prop을 선언한 `.tsx` 컴포넌트 | 19개: `accordion`, `agent-request`, `card`, `choice-group`, `choice-tiles`, `combobox`, `date-picker`, `dialog`, `floating-bar`, `frame-label`, `inspector-bindings`, `menu`, `popover`, `reading-order`, `side-panel`, `stack-row`, `theme-gallery`, `toast`, `well-card`. 떠 있는 것(`dialog`, `floating-bar`, `menu`, `popover`, `toast`, 그리고 패널이 뜨는 `combobox`와 `date-picker`)은 남기고 나머지는 정리한다. 패널 그림자가 컨테이너 prop인지 패널 prop인지는 2단계에서 확인한다. |
| 12 (mono) | `font-mono`를 쓰는 비픽스처 파일을 가진 컴포넌트 | 21개: `activity-tree`, `badge`, `canvas-guide`, `canvas-ruler`, `canvas-selection`, `change-detail`, `chip`, `code-diff`, `copy-line`, `floating-bar`, `font-options`, `frame-label`, `gradient-editor`, `list`, `list-description`, `message`, `otp-input`, `position-size`, `stepper`, `token-diff`, `tool-call`. 코드를 보이는 `code-diff`, `token-diff`, `copy-line`은 남는다. |
| 9 (가운뎃점) | 구분자 `grep`(규칙 9 점검 명령) | 1곳: `agent-request/agent-request.tsx` 140번째 줄 |
| radius 어휘 | `2xs`, `3xl`, `4xl`를 적은 비픽스처 파일을 가진 컴포넌트 | 28개. 목표와 이행은 FOUNDATION 모서리 절에 있다. |

## 6. 검토 점검표

컴포넌트 하나를 검토할 때 아래를 순서대로 묻는다. 하나라도 아니오면 해당 규칙 번호를 붙여 돌려보낸다.

1. 성격이 하나로 정해졌는가. 그 성격이 가질 수 있는 축만 남았는가. (2절)
2. 기본 디자인이 하나인가. 남긴 variant가 서로 눈에 보이게 다른가. (규칙 1, 2)
3. 크기마다 높이, 글, 아이콘이 함께 달라지는가. 아이콘이 글보다 커지지 않는가. (규칙 2, 17)
4. variant에 구조 선택(위치, 여백, 그림자)이 섞이지 않았는가. (규칙 3)
5. 상태가 variant와 tone이 바뀌어도 같게 보이는가. (규칙 4)
6. 다른 동작을 플래그로 접지 않았는가. 같은 일을 하는 컴포넌트가 따로 있지 않은가. (규칙 5)
7. 모양에 닿지 않는 prop이 없는가. (규칙 6)
8. 항목을 나열한다면 간격 조절 prop이 있는가. (규칙 7)
9. 이름이 실제 역할을 말하는가. (규칙 8)
10. 간격, 모서리, 글이 토큰인가. 구분자 가운뎃점이 없는가. 아이콘 중심과 글 중심이 맞는가. (규칙 9, 4절)
11. `tone`이 상태나 피드백 컴포넌트에만 있는가. 행 하나의 상태가 행 prop인가. (규칙 10, 16)
12. `shadow` prop이 떠 있는 컴포넌트에만 있는가. (규칙 11)
13. `font-mono`가 코드에만 있는가. (규칙 12)
14. 대화나 에이전트 컴포넌트가 Fresnel 화면과 같은가. (규칙 13)
15. 한 앱에서만 쓰는 부품이 아닌가. 레이아웃 부품이 레이아웃 prop만 가지는가. (규칙 14)
16. 다른 컴포넌트가 가진 동작(메뉴 열림, 단추)을 품고 있지 않은가. (규칙 15)
17. 행 prop과 컨테이너 prop이 나뉘어 있는가. (규칙 16)
18. 디자인이 의도한 품질인가. Fresnel과 Caustic의 다른 컴포넌트와 일관되는가. (규칙 18)
19. 정렬: 줄 높이로 어긋난 곳이 없는가. 형제는 `gap`으로 띄웠는가. (4절)
20. 움직임이 있다면 모션 토큰의 길이와 곡선을 쓰는가, `prefers-reduced-motion`에서 꺼지는가. (FOUNDATION 움직임)

2단계에서 항목 11, 12, 13(`tone`, `shadow`, `font-mono`)과 항목 10의 구분자 검사는 스크립트로 만든다. 나머지는 사람이 본다.
