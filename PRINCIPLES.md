# Caustic 원칙

Caustic은 React, Tailwind 4, Radix로 만든 범용 UI 컴포넌트 라이브러리다. 이 문서는 Caustic으로 제품 화면을 만드는 사람과 코딩 에이전트가 먼저 읽는 문서다. 필요한 컴포넌트를 찾고, 고르고, 디자인을 확인하고, 조립하는 방법을 1절부터 6절까지 적었다. Caustic 컴포넌트를 새로 만들거나 고치는 사람이 지킬 규칙은 7절에 따로 모았다.

값의 정의(색, 글, 간격, 모서리, 깊이, 움직임)는 [FOUNDATION.md](FOUNDATION.md)에, 컴포넌트 코드를 쓰는 절차는 [CONTRIBUTING.md](CONTRIBUTING.md)에 있다.

## 길잡이

| 하려는 일 | 읽을 곳 |
|---|---|
| 어떤 컴포넌트가 있는지 훑는다 | 1절의 순서 1과 2, 2.3절 표 |
| 필요한 것에 맞는 컴포넌트를 고른다 | 3절 |
| 고른 컴포넌트의 prop과 값을 안다 | 1절의 순서 3, 4절 |
| 컴포넌트가 실제로 어떻게 보이는지 확인한다 | 5.1절 |
| 내가 쓴 화면 코드가 맞는지 검사한다 | 5.2절, 5.3절 |
| 컴포넌트를 조립하거나 조금 바꿔 쓴다 | 6절 |
| 맞는 컴포넌트가 없다 | 6.4절 |
| Caustic 컴포넌트를 만들거나 고친다 | 7절, CONTRIBUTING.md |

## 1. 찾는 법

Caustic의 정보는 아래 원본에 나뉘어 있다. 에이전트는 위에서부터 필요한 만큼만 읽는다. 라이브러리 소스를 통째로 읽을 필요는 없다.

| 순서 | 원본 | 알려 주는 것 | 여는 법 |
|---|---|---|---|
| 1 | 색인 `llms.txt` | 모든 컴포넌트를 역할별로 한 줄씩 적은 목록이다. 프롬프트에 그대로 넣을 수 있는 크기다. | `@caustic/catalog/llms.txt` |
| 2 | 찾기 | 필요를 말로 적으면 맞는 컴포넌트를 순위로 돌려주고, 함께 볼 형제 컴포넌트를 알려 준다. | `caustic find "<필요>"`, `caustic list --tree`, `caustic roles [역할]` |
| 3 | 컴포넌트 상세 | `brief`는 쓰임과 부품을, `api`는 prop과 축의 값, 이벤트, 라벨 필요 여부를, `full`은 키보드, 예시 코드, 안내를 보여 준다. | `caustic show <id…> --depth brief\|api\|full` |
| 4 | 화면 구성 예 | 화면 종류마다 영역을 나누고 영역에 흔히 놓는 컴포넌트를 적은 구성표다. | `caustic recipes [id]` |
| 5 | 문서 페이지 | 컴포넌트를 실제로 그려서 보여 준다. 구성은 5.1절에 있다. | 문서 사이트의 `#/c/<id>` |
| 6 | 토큰 | 쓸 수 있는 유틸리티 이름을 묶음별로 보여 준다. 값과 뜻은 FOUNDATION.md가 정한다. | `caustic tokens [묶음]` |
| 7 | 검사 | 내가 쓴 코드가 토큰과 컴포넌트 계약을 지키는지 본다. | `caustic check <파일…>` |
| 8 | 스펙 | 컴포넌트 계약의 원본이다. 슬롯, 축, 상태, prop, 이벤트, 슬롯별 스타일, 동작 시나리오, 접근성을 담는다. | `packages/spec/src/specs/<id>.spec.ts` |

- **작업 순서를 통째로 받으려면 스킬을 쓴다.** `caustic init`이 `caustic` 스킬을 프로젝트에 설치한다. 스킬은 화면 나누기, 찾기, 상세 보기, 만들기, 검사, 되짚어 보기의 여섯 단계를 안내한다.
- **세션을 시작할 때 `caustic`을 한 번 실행한다.** 카탈로그 버전과 컴포넌트 수, 다음에 쓸 명령이 나온다. 종료 코드 2는 카탈로그를 읽지 못했다는 뜻이다. 그때는 API를 추측하지 말고 환경 문제로 보고한다.
- **모든 명령은 `--json`을 받는다.** 출력을 프로그램으로 읽을 때 쓴다. 전체 데이터는 `@caustic/catalog/catalog.json`에 있다.
- **스펙이 원본이다.** 카탈로그와 CLI 출력은 스펙과 소스에서 생성한다. 이 문서의 표는 길잡이이고, 컴포넌트 하나의 정확한 prop과 값은 `caustic show`와 스펙이 말한다. 둘이 이 문서와 다르면 그쪽을 따른다.
- **카탈로그에 항목이 없는 컴포넌트는 `caustic show`가 찾지 못한다.** 그때는 스펙의 `purpose`와 문서 페이지를 읽는다.
- **추측하지 않는다.** prop 이름, 값, 토큰 이름은 위 원본에서 확인하고 쓴다. 이름이 그럴듯해도 원본에 없으면 없는 것이다.
- 패키지를 설치하는 방법과 CSS를 전달하는 방법은 아직 정해지지 않았다. `[결정 필요: 1, 2]` 정해지면 설치 안내는 루트 README가 맡는다.

## 2. 컴포넌트 분류

컴포넌트는 두 기준으로 나눈다. 기능 분류는 "무슨 일을 하는가"이고, 계층은 "어디에나 쓰는 부품인가, 한 상황을 위해 디자인한 것인가"다. 기능 분류로 후보를 찾고, 계층으로 그 컴포넌트를 얼마나 바꿔 쓸 수 있는지 안다.

### 2.1 기능 분류

범용 UI 라이브러리들이 공통으로 쓰는 일곱 갈래를 따른다. 여기에 특정 종류의 제품에서만 쓰는 컴포넌트를 도메인 묶음 셋으로 따로 둔다.

| 분류 | 하는 일 | 역할 가족(`caustic list --role`) |
|---|---|---|
| 액션 | 누르면 명령이 실행된다. | `action` |
| 입력과 선택 | 사람이 값을 적거나 고른다. | `input`, `choice` |
| 데이터 표시 | 읽기만 하는 정보를 보여 준다. 표지, 목록, 표, 기록이 여기에 든다. | `display`, `collection` |
| 피드백 | 일어난 일이나 지금 상태를 알린다. 알림, 진행, 로딩, 빈 상태가 여기에 든다. | `feedback` |
| 내비게이션 | 화면, 구역, 단계 사이를 옮겨 다니게 한다. | `navigation` |
| 오버레이 | 다른 내용 위에 떠서 열리고 닫힌다. | `overlay` |
| 레이아웃과 구조 | 내용을 담고, 나누고, 제목을 붙인다. | `layout` |
| 도메인: 대화와 에이전트 | 에이전트와 주고받는 대화, 에이전트가 하는 일과 요청을 보여 준다. | `agent` |
| 도메인: 디자인 편집 | 디자인 도구의 속성 편집기와 디자인 토큰 표시다. | `property`, `display.token`, `display.change` |
| 도메인: 캔버스 | 디자인 캔버스 위에 그리는 표시와 레이어 목록이다. | `canvas` |

- 한 컴포넌트는 한 분류에 속한다. 다른 일에도 쓸 수 있는 경우는 카탈로그의 `alsoFits`가 알려 준다.
- 떠 있는 컴포넌트는 내용이 무엇이든 오버레이로 본다. 예외는 `toast`다. 떠 있지만 알림이 존재 이유이므로 피드백에 둔다.
- `caustic list --category`는 스펙이 보관용으로 쓰는 분류(`primitive`, `form`, `data`, `card`, `overlay`, `list`, `structure`, `navigation`, `inspector`, `canvas`, `agent`)를 받는다. 이 표와 일대일로 맞지 않으므로, 일로 좁힐 때는 `--role`을 쓴다.

### 2.2 계층

| 계층 | 뜻 | 바꿔 쓰는 방법 |
|---|---|---|
| 프리미티브 | 어느 제품, 어느 화면에나 놓는 범용 부품이다. 컨트롤이나 표지 하나이거나, 상호작용 패턴 하나(대화상자, 메뉴, 탭, 목록, 표)를 구현한 틀이다. 안에 무엇을 넣을지는 쓰는 쪽이 정한다. | 공용 스타일 축(`variant`, `size`, `radius`)으로 모양을 고른다(4절). |
| 복합 컴포넌트 | 한 가지 상황을 위해 배치, 글 단계, 간격까지 디자인을 정해 둔 컴포넌트다. 대개 프리미티브 여럿을 조립한다. 카드, 대화 입력창, 날짜 선택기, 속성 편집기가 여기에 든다. | 기본 디자인 하나를 그대로 쓴다. 내용 prop과 슬롯으로 내용을 채운다. |

프리미티브는 모양에 따라 다시 둘로 본다.

- **단일형**은 한 덩어리로 그려진다. 단추, 입력란, 배지, 칩, 스위치가 그렇다.
- **컨테이너형**은 항목이나 내용을 담는다. 대화상자, 메뉴, 탭, 목록, 표, 라디오 묶음이 그렇다.

계층을 가르는 질문은 하나다. "이 컴포넌트가 놓일 화면을 이름만 듣고 떠올릴 수 있는가." 떠올릴 수 있으면(대화 입력창, 채움 편집, 날짜 고르기) 복합 컴포넌트다. 어디에든 놓을 수 있고 안의 내용을 쓰는 쪽이 정하면 프리미티브다.

### 2.3 전체 컴포넌트

`packages/react/src/components`의 106개다. 컴포넌트 id는 폴더 이름이고, `caustic show <id>`와 문서 주소 `#/c/<id>`에 그대로 쓴다.

| 분류 | 프리미티브 | 복합 컴포넌트 |
|---|---|---|
| 액션 | `button`, `icon-button`, `button-group`, `list-row-button` | |
| 입력과 선택 | `input`, `textarea`, `number-field`, `number-stepper`, `otp-input`, `tag-input`, `select`, `combobox`, `picker-trigger`, `checkbox`, `radio-group`, `switch`, `slider`, `segmented-control`, `toggle-group`, `chip`, `choice-group`, `choice-tiles`, `field` | `calendar`, `date-picker`, `file-upload` |
| 데이터 표시 | `avatar`, `badge`, `kbd`, `caption`, `list`, `list-description`, `table`, `timeline` | `copy-line`, `code-diff` |
| 피드백 | `alert`, `toast`, `progress`, `loading-indicator`, `skeleton`, `shimmer-text`, `empty-state` | |
| 내비게이션 | `tabs`, `breadcrumb`, `pagination`, `stepper`, `list-navigation` | |
| 오버레이 | `dialog`, `sheet`, `popover`, `tooltip`, `menu`, `floating-bar` | `command-palette` |
| 레이아웃과 구조 | `accordion`, `side-panel`, `section-header`, `separator`, `scroll-area`, `resize-handle` | `card`, `well-card`, `app-tile`, `screen-header`, `settings-list` |
| 대화와 에이전트 | | `composer`, `message`, `thinking`, `tool-call`, `agent-request`, `activity-tree`, `system-row`, `context-analytics` |
| 디자인 편집: 속성 | | `position-size`, `auto-layout`, `alignment-pad`, `constraints-control`, `grid-tracks`, `corner-radius`, `angle-dial`, `color-picker`, `color-well`, `paint-well`, `channel-slider`, `gradient-editor`, `stroke-editor`, `text-properties`, `font-options`, `easing-curve`, `property-stack`, `stack-row`, `inspector-bindings`, `theme-gallery` |
| 디자인 편집: 토큰과 검사 | | `color-tile`, `alias-chain`, `token-diff`, `change-detail`, `policy-findings`, `reading-order` |
| 캔버스 | | `canvas-selection`, `canvas-guide`, `canvas-ruler`, `canvas-comment`, `frame-label`, `layer-tree` |

프리미티브는 55개, 복합 컴포넌트는 51개다. 아이콘과 상태 점(`DotOrb`)은 컴포넌트가 아니다. `@caustic/react/icons`에서 가져온다.

## 3. 컴포넌트 고르기

### 3.1 고르는 순서

1. **필요를 위젯 이름이 아니라 일로 적는다.** "알약 모양 단추"보다 "세 가지 보기 가운데 하나 고르기"가 잘 찾아진다. `caustic find "<일>"`에 그대로 넣는다.
2. **일을 먼저 맞추고, 다음에 자리를 맞춘다.** 같은 일을 하는 컴포넌트도 놓이는 자리가 다르다. 양식에서는 `select`가, 도구 줄에서는 `segmented-control`이 맞는다.
3. **`consider`의 `when`을 모두 읽는다.** 내 상황을 말하는 줄이 있으면 그 컴포넌트로 바꾼다. 없으면 처음 고른 것을 쓴다. `consider`는 금지가 아니라 함께 보라는 안내다.
4. **범용보다 맞춤을 먼저 본다.** 그 상황을 위해 만든 복합 컴포넌트가 있으면 프리미티브를 손으로 조립하지 않는다. 검사 결과는 `list`로 행을 짜지 않고 `policy-findings`를 쓴다.
5. **맞는 것이 없으면 억지로 끼우지 않는다.** 6.4절을 따른다.

### 3.2 상황에서 컴포넌트로

세 단계로 좁힌다. 먼저 하려는 일의 큰 갈래(의도)를 고르고, 그 갈래의 표에서 가장 가까운 상황을 찾고, 그 줄의 후보 묶음에서 가르는 신호로 하나를 정한다. 후보 묶음은 답이 아니라 살펴볼 범위다. 묶음 안의 컴포넌트는 `caustic show <id…>`로 나란히 놓고 `consider`의 `when`을 읽은 뒤 정한다.

같은 묶음은 CLI로도 얻는다. `caustic find "<일>"`은 일을 말로 적으면 후보를 순위로 돌려주고, `caustic roles <역할>`은 그 역할을 맡는 컴포넌트와 그 역할에도 맞는 컴포넌트를 모두 보여 준다. 아래 표와 CLI가 다르면 CLI를 따른다.

#### 1단계: 의도

| 의도 | 볼 곳 | 역할(`caustic roles <역할>`) | 마지막 판단표 |
|---|---|---|---|
| 명령을 실행하게 한다 | 가 | `action.primary`, `action.secondary`, `action.icon`, `action.group` | 3.3 명령 |
| 여럿 가운데 고르게 한다 | 나 | `choice.single`, `choice.multi`, `choice.toggle`, `input.pick` | 3.3 선택 |
| 값을 적어 넣게 한다 | 다 | `input.text`, `input.number`, `input.date`, `input.color`, `input.file`, `layout.form` | 3.3 글 입력, 3.3 숫자 |
| 정보를 보여 준다 | 라 | `display.status`, `display.identity`, `display.metric`, `display.data`, `display.code`, `display.change`, `collection.list`, `collection.tree` | 3.3 목록과 표 |
| 상태를 알리거나 기다리게 한다 | 마 | `feedback.inline`, `feedback.transient`, `feedback.progress`, `feedback.empty`, `feedback.findings` | 3.3 알림과 기다림 |
| 다른 곳으로 옮겨 가게 한다 | 바 | `navigation.global`, `navigation.local`, `navigation.steps` | 3.3 이동 |
| 내용 위에 띄운다 | 사 | `overlay.modal`, `overlay.anchored`, `overlay.hint` | 3.3 오버레이 |
| 내용을 담고 나눈다 | 아 | `layout.container`, `layout.structure` | 3.3 묶음 |
| 에이전트와 함께 일한다 | 자 | `agent.conversation`, `agent.plan`, `agent.request` | |
| 디자인을 편집한다 | 차 | `property.editor`, `property.panel`, `display.token`, `canvas.annotation`, `canvas.control` | |

한 화면 요소가 두 의도에 걸치면 사람이 그 요소로 무엇을 하는지를 먼저 본다. 누르면 무언가 실행되면 명령이고, 값이 남으면 선택이나 입력이고, 보이는 내용이 바뀌면 이동이다.

#### 2단계: 상황과 후보 묶음

**가. 명령을 실행하게 한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 영역의 주 동작 하나(저장, 실행, 만들기) | `button`, `icon-button` | 글 라벨이 있어야 뜻이 통하는가. 주 동작은 한 영역에 하나만 `solid`로 둔다. |
| 주 동작 옆의 보조 동작(취소, 뒤로, 더 보기) | `button`, `icon-button`, `menu` | 보조 동작이 몇 개인가. 둘까지는 나란히 두고, 그보다 많으면 접는다. |
| 도구 줄이나 행 안의 조용한 명령 | `icon-button`, `button`, `button-group`, `toggle-group` | 아이콘만으로 뜻이 통하는가. 누른 뒤 눌린 상태가 남는가. |
| 관련 명령 여럿을 한 덩어리로 묶는다 | `button-group`, `toggle-group`, `floating-bar`, `menu` | 상태가 남는가. 내용 위에 떠 있는가. 모두 늘 보여야 하는가. |
| 한 대상에 딸린 명령 목록 | `menu`, `popover`, `button-group` | 목록인가, 조작하는 패널인가. 자주 쓰는 명령이 한둘뿐인가. |
| 어디서나 명령을 찾아 실행한다 | `command-palette`, `menu`, `combobox` | 앱 전체의 명령인가, 대상 하나의 명령인가. 고른 것이 값으로 남는가. |
| 줄이나 카드 전체를 눌러 열거나 이동한다 | `list-row-button`, `list`, `app-tile`, `list-navigation` | 한 줄인가 묶음인가. 카드 모양인가. 갈 곳의 목록인가. |
| 값을 복사하게 한다 | `copy-line`, `list-description`, `icon-button` | 복사할 값 자체가 내용인가, 사실 목록의 한 값인가. |
| 되돌리기 어려운 동작을 확인받는다 | `dialog`, `popover`, `toast`, `button` | 하던 일을 멈추고 물어야 하는가. 실행한 뒤 되돌리기를 줄 수 있는가. |
| 빠른 선택지나 제안을 눌러 실행한다 | `chip`, `button`, `choice-group` | 누르면 실행되는가, 켜진 상태로 남는가. 선택지에 설명이 붙는가. |

**나. 여럿 가운데 고르게 한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 하나를 고르고 선택지가 적다 | `segmented-control`, `radio-group`, `choice-group`, `choice-tiles`, `toggle-group`, `select` | 선택지가 늘 보여야 하는가. 설명이 붙는가. 자리가 얼마나 좁은가. |
| 하나를 고르고 선택지가 많다 | `select`, `combobox`, `list`, `menu`, `command-palette` | 일곱 개쯤을 넘는가. 적어서 걸러야 하는가. 고른 것이 값인가 명령인가. |
| 여럿을 고른다 | `checkbox`, `choice-group`, `choice-tiles`, `toggle-group`, `chip`, `tag-input`, `list` | 선택지가 정해져 있는가, 자유로 적는가. 글인가 아이콘인가. 줄마다 내용이 많은가. |
| 하나를 켜고 끈다 | `switch`, `checkbox`, `icon-button`, `chip`, `toggle-group` | 바로 적용되는가, 저장할 때 적용되는가. 양식인가 도구 줄인가. |
| 보기나 모드를 바꾼다 | `segmented-control`, `tabs`, `toggle-group`, `select` | 같은 내용의 보기만 바뀌는가, 아래 패널 전체가 바뀌는가. |
| 목록을 거른다 | `chip`, `segmented-control`, `select`, `combobox`, `checkbox`, `input` | 기준이 몇 개인가. 여러 기준을 함께 켜는가. 글로 찾는가. |
| 선택지마다 설명, 값, 그림이 붙는다 | `choice-group`, `choice-tiles`, `radio-group`, `list`, `theme-gallery` | 한 줄 설명인가, 같은 크기 타일인가, 미리보기 그림인가. |
| 행을 골라 한꺼번에 처리한다 | `table`, `list`, `checkbox`, `floating-bar` | 열을 비교하는가. 고른 뒤의 명령을 어디에 띄우는가. |
| 좁은 자리에서 열어서 고른다 | `select`, `combobox`, `picker-trigger`, `menu`, `date-picker` | 목록이 내장돼 있는가, 내가 만든 패널을 여는가. |
| 아이콘으로 정렬이나 서식을 고른다 | `toggle-group`, `segmented-control`, `icon-button`, `alignment-pad` | 하나만 켜지는가, 여럿이 켜지는가. 격자 위치를 고르는가. |
| 범위 안의 몇 단계 가운데 고른다 | `slider`, `segmented-control`, `radio-group` | 단계의 이름을 모두 읽혀야 하는가, 위치로 가늠하면 되는가. |
| 에이전트가 낸 질문에 답을 고른다 | `choice-group`, `agent-request`, `radio-group`, `chip` | 고르면 바로 진행되는가. 승인과 거절이 함께 있는가. |

**다. 값을 적어 넣게 한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 짧은 글 한 줄 | `input`, `combobox`, `number-field`, `tag-input` | 자유로운 글인가. 제안 목록에서 맞춰야 하는가. 숫자인가. 값이 여럿인가. |
| 긴 글 | `textarea`, `composer`, `input` | 양식의 한 칸인가, 에이전트에게 보내는 말인가. 한 줄에 들어가는가. |
| 짧은 값 여러 개 | `tag-input`, `combobox`, `chip`, `textarea` | 자유로 적는가, 정해진 목록에서 고르는가. 보여 주기만 하는가. |
| 정확한 숫자 | `number-field`, `number-stepper`, `input`, `slider` | 단위가 있는가. 끌거나 화살표로 바꾸는가. 단추로 한 단계씩 바꾸는가. 숫자 모양의 글(전화번호)인가. |
| 범위에서 가늠하는 숫자 | `slider`, `number-field`, `number-stepper`, `angle-dial` | 느낌이 중요한가, 정확한 값이 중요한가. 각도인가. |
| 자릿수가 정해진 코드 | `otp-input`, `input` | 칸이 자릿수대로 나뉘어야 하는가. |
| 날짜나 기간 | `date-picker`, `calendar`, `input` | 양식 칸에서 여는가, 달력을 펼쳐 두는가. |
| 색 | `color-picker`, `color-well`, `paint-well`, `channel-slider`, `gradient-editor`, `input` | 색을 고르는 패널인가, 지금 색을 보이는 칸인가. 채널마다 조절하는가. 그라디언트인가. |
| 파일 | `file-upload`, `composer`, `button` | 올리는 진행을 줄마다 보여야 하는가. 대화에 붙이는 첨부인가. |
| 검색어 | `input`, `combobox`, `command-palette` | 결과가 아래 목록으로 붙는가. 값을 고르는가, 명령을 실행하는가. |
| 칸에 라벨, 도움말, 오류를 붙인다 | `field`, `caption`, `alert`, `section-header` | 칸 하나에 관한 것인가, 양식 전체에 관한 것인가. |
| 설정 화면에서 라벨과 컨트롤을 짝짓는다 | `settings-list`, `list`, `field`, `section-header` | 행으로 이어지는 설정인가, 위에서 아래로 채우는 양식인가. |
| 에이전트에게 보낼 말 | `composer`, `textarea`, `chip` | 보내기, 첨부, 모드 선택이 함께 있는가. 제안 문구를 눌러 채우는가. |

**라. 정보를 보여 준다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 짧은 상태, 분류, 개수 | `badge`, `chip`, `kbd`, `avatar` | 읽기만 하는가, 누르거나 지울 수 있는가. 키인가. 사람인가. |
| 누구인지 | `avatar`, `badge`, `list-description`, `message` | 그림으로 충분한가. 이름과 역할을 글로 적어야 하는가. |
| 한 대상의 사실 여러 개 | `list-description`, `table`, `card`, `well-card`, `settings-list` | 이름과 값의 짝인가. 숫자 하나가 중심인가. 값을 바꿀 수 있는가. |
| 여러 대상을 비교한다 | `table`, `list`, `card`, `app-tile` | 열이 여럿인가. 정렬하거나 골라야 하는가. 카드 하나가 한 대상인가. |
| 같은 모양의 항목이 이어진다 | `list`, `table`, `list-navigation`, `timeline`, `settings-list` | 항목이 내용인가, 갈 곳인가, 시간 순서인가, 설정인가. |
| 중첩된 계층 | `activity-tree`, `layer-tree`, `list-navigation`, `accordion` | 무엇의 계층인가(실행 단계, 디자인 레이어, 갈 곳, 접는 구역). |
| 숫자 하나를 강조한다 | `well-card`, `card`, `progress`, `badge`, `context-analytics` | 한도에 대한 측정인가. 추세나 맥락이 붙는가. 한 줄 안의 작은 숫자인가. |
| 시간 순서의 기록 | `timeline`, `activity-tree`, `list`, `change-detail`, `stepper` | 이미 일어난 일인가, 앞으로 할 단계인가. 지금 진행 중인 실행인가. |
| 코드나 명령 | `code-diff`, `copy-line`, `tool-call`, `kbd` | 바뀐 줄을 검토하는가. 복사할 한 줄인가. 실행된 도구의 결과인가. |
| 바뀐 것의 전과 후 | `code-diff`, `token-diff`, `change-detail`, `timeline` | 코드인가, 토큰 값인가, 속성 변경 목록인가, 개정의 이력인가. |
| 단축키 | `kbd`, `tooltip`, `menu` | 글 속에 적는가, 컨트롤에 올렸을 때 보이는가, 메뉴 항목 옆에 붙는가. |
| 설명 문장 | `caption`, `section-header`, `field`, `tooltip`, `alert` | 늘 보이는가, 올렸을 때만 보이는가. 칸에 딸렸는가. 주의를 끌어야 하는가. |
| 긴 내용을 나눠 보여 준다 | `pagination`, `scroll-area`, `table`, `accordion`, `tabs` | 쪽으로 끊는가, 이어서 스크롤하는가, 구역으로 접는가. |
| 검사 결과 | `policy-findings`, `reading-order`, `alert`, `list`, `badge` | 심각도와 고치는 동작이 줄마다 붙는가. 결과가 하나뿐인가. |

**마. 상태를 알리거나 기다리게 한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 지금 맥락의 알림이 남아 있어야 한다 | `alert`, `field`, `badge`, `policy-findings` | 영역 전체에 관한 것인가, 칸 하나나 항목 하나에 관한 것인가. 여러 건인가. |
| 방금 한 일의 결과를 알린다 | `toast`, `alert`, `badge`, `system-row` | 스스로 사라져도 되는가. 대화 기록의 한 줄로 남아야 하는가. |
| 알리면서 결정을 받는다 | `dialog`, `agent-request`, `alert`, `popover` | 하던 일을 멈춰야 하는가. 묻는 쪽이 에이전트인가. 동작 단추 하나로 충분한가. |
| 아직 아무것도 없다 | `empty-state`, `skeleton`, `alert`, `caption` | 정말 비어 있는가, 오는 중인가, 실패했는가. 다음 할 일을 줄 수 있는가. |
| 기다리게 하고, 얼마나 됐는지 안다 | `progress`, `stepper`, `file-upload`, `activity-tree` | 양인가, 이름 붙은 단계인가. 항목마다 진행이 따로인가. |
| 기다리게 하고, 얼마나 걸릴지 모른다 | `loading-indicator`, `skeleton`, `shimmer-text`, `thinking` | 올 내용의 배치를 아는가. 글 한 줄로 조용히 알리는가. 에이전트의 생각인가. |
| 컨트롤 안에서 진행을 보인다 | `loading-indicator`, `button`, `shimmer-text` | 컨트롤이 바쁨 상태를 스스로 알리는가. 표시가 장식인가. |
| 항목 하나의 상태 | `badge`, `chip`, `progress`, `tool-call`, `list` | 짧은 말인가, 진행 정도인가. 그 컴포넌트가 행의 상태 prop을 가졌는가. |
| 한도에 대한 측정 | `progress`, `context-analytics`, `well-card`, `badge` | 막대나 고리로 보이는가. 구성 내역이 필요한가. |
| 입력값을 검증한 결과 | `field`, `alert`, `toast`, `input` | 칸 옆에 붙는가, 양식 위에 모으는가. 보낸 뒤에 알게 되는가. |
| 에이전트가 일하는 중이다 | `thinking`, `tool-call`, `shimmer-text`, `activity-tree`, `loading-indicator` | 생각인가, 도구 실행인가, 여러 단계의 계획인가. |

**바. 다른 곳으로 옮겨 가게 한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 앱의 큰 영역 사이 | `list-navigation`, `side-panel`, `tabs`, `command-palette` | 갈 곳이 몇 개인가. 옆 기둥에 늘 보이는가. 단축키로 건너뛰는가. |
| 한 영역 안의 형제 보기 사이 | `tabs`, `segmented-control`, `list-navigation`, `accordion` | 패널 전체가 바뀌는가. 보기만 바뀌는가. 여러 구역을 함께 펴 두는가. |
| 계층의 위와 아래 | `breadcrumb`, `screen-header`, `list-row-button`, `list-navigation` | 여러 단계를 거슬러 오르는가, 한 단계 뒤로만 가는가. 아래로 들어가는 줄인가. |
| 긴 결과를 넘긴다 | `pagination`, `scroll-area`, `table` | 쪽 번호가 뜻이 있는가. 이어서 읽는 편이 나은가. |
| 순서가 정해진 단계 | `stepper`, `tabs`, `timeline`, `progress` | 순서대로만 가는가, 자유로 오가는가. 지난 일의 기록인가. |
| 다른 화면으로 가는 카드나 줄 | `app-tile`, `list-row-button`, `list`, `card` | 전체가 누를 대상 하나인가. 안에 다른 컨트롤이 있는가. |
| 긴 쪽 안의 구역 사이 | `accordion`, `tabs`, `section-header`, `list-navigation` | 한 번에 한 구역만 보는가. 제목만 두고 이어서 읽는가. |

**사. 내용 위에 띄운다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 컨트롤의 이름이나 짧은 힌트 | `tooltip`, `popover`, `kbd`, `caption` | 읽기만 하는가. 터치에서도 보여야 하는가. 늘 보여도 되는가. |
| 트리거 옆의 작은 조작 패널 | `popover`, `menu`, `date-picker`, `color-picker`, `picker-trigger` | 안에 든 것이 목록인가 컨트롤인가. 그 용도의 선택기가 이미 있는가. |
| 명령이나 선택지의 목록 | `menu`, `select`, `combobox`, `command-palette` | 명령인가 값인가. 검색이 필요한가. 트리거에 붙는가, 전역인가. |
| 흐름을 멈추고 결정이나 입력을 받는다 | `dialog`, `sheet`, `agent-request`, `popover` | 뒤 화면을 가려야 하는가. 흐름 안에 두어도 되는가. |
| 곁에서 하는 보조 작업 | `sheet`, `side-panel`, `dialog`, `popover` | 잠깐 열었다 닫는가, 계속 붙어 있는가. 뒤 화면을 보면서 하는가. |
| 작업면 위에 떠 있는 도구 | `floating-bar`, `button-group`, `number-stepper`, `toggle-group` | 떠 있는 틀인가, 그 안에 놓는 컨트롤인가. |
| 떠올랐다 사라지는 알림 | `toast`, `alert`, `tooltip` | 사람이 한 동작의 결과인가. 남아 있어야 하는가. |

**아. 내용을 담고 나눈다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 화면이나 구역에 제목을 붙인다 | `screen-header`, `section-header`, `caption`, `breadcrumb` | 화면 맨 위인가, 구역 위인가. 뒤로 가기와 주 동작이 함께 있는가. |
| 관련 내용을 한 덩어리로 묶는다 | `card`, `well-card`, `list`, `accordion`, `section-header` | 면이 있어야 읽히는가. 숫자 하나가 중심인가. 같은 모양의 행인가. 접어야 하는가. |
| 카드를 격자로 놓는다 | `card`, `app-tile`, `choice-tiles`, `well-card`, `theme-gallery` | 누르면 이동하는가, 선택되는가, 읽기만 하는가. |
| 접었다 편다 | `accordion`, `tabs`, `side-panel`, `sheet` | 쪽 안의 구역인가, 화면 옆의 영역인가. 여러 개를 함께 펴는가. |
| 화면 옆의 영역 | `side-panel`, `sheet`, `resize-handle`, `list-navigation` | 붙어 있는가, 떠서 열리는가. 너비를 끌어서 바꾸는가. |
| 영역을 나눈다 | `separator`, `section-header`, `resize-handle` | 간격만으로 나뉘는가. 선이 필요한가. 경계를 끌어야 하는가. |
| 넘치는 내용을 담는다 | `scroll-area`, `pagination`, `accordion`, `tabs` | 이어서 읽는가, 끊어서 보는가, 나눠서 숨기는가. |
| 양식을 배치한다 | `field`, `settings-list`, `section-header`, `separator` | 라벨이 칸 위에 오는가, 행의 왼쪽에 오는가. 묶음마다 제목이 필요한가. |

**자. 에이전트와 함께 일한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 말을 주고받는다 | `composer`, `message`, `system-row`, `avatar` | 사람이 적는 곳인가, 한 차례의 말인가, 시스템이 한 일의 기록인가. |
| 에이전트가 지금 하는 일을 보인다 | `thinking`, `tool-call`, `activity-tree`, `shimmer-text`, `loading-indicator` | 생각인가, 도구 하나의 실행인가, 계획 아래 여러 실행인가. |
| 에이전트가 승인이나 결정을 구한다 | `agent-request`, `choice-group`, `dialog`, `alert`, `code-diff`, `token-diff` | 대화 흐름 안에서 묻는가. 검토할 변경이 붙는가. 선택지 가운데 고르는가. |
| 에이전트의 계획과 지난 기록 | `activity-tree`, `timeline`, `stepper`, `change-detail` | 진행 중인 실행인가, 끝난 이력인가, 앞으로의 단계인가. |
| 에이전트가 만든 결과를 검토한다 | `code-diff`, `token-diff`, `change-detail`, `card`, `message` | 결과의 종류가 코드인가, 토큰인가, 속성 변경인가, 글인가. |
| 다음에 할 일을 제안받는다 | `chip`, `choice-group`, `button`, `policy-findings` | 눌러서 입력창을 채우는가, 바로 실행하는가. 검사에서 나온 제안인가. |
| 세션의 사용량을 보인다 | `context-analytics`, `progress`, `badge` | 구성 내역까지 보이는가, 한 줄 측정으로 충분한가. |
| 세션 목록을 보인다 | `list-navigation`, `list`, `side-panel` | 세션 사이를 옮겨 가는가. 상태 표시가 줄마다 붙는가. |

에이전트가 말하고, 계획하고, 묻고, 실행한 것에는 이 갈래의 컴포넌트를 먼저 본다. 범용 컴포넌트에 색을 입혀 에이전트를 나타내지 않는다.

**차. 디자인을 편집한다**

| 상황 | 후보 묶음 | 가르는 신호 |
|---|---|---|
| 위치, 크기, 배치 속성 | `position-size`, `auto-layout`, `alignment-pad`, `constraints-control`, `grid-tracks`, `number-field` | 속성 한 묶음을 통째로 다루는가, 값 하나만 다루는가. |
| 모서리와 선 | `corner-radius`, `stroke-editor`, `number-field`, `slider` | 네 모서리나 네 변을 따로 다루는가. 값 하나인가. |
| 색과 칠 | `color-picker`, `color-well`, `paint-well`, `channel-slider`, `gradient-editor`, `property-stack`, `stack-row` | 고르는 패널인가, 한 줄의 칠인가, 칠이 여러 겹인가. |
| 글 속성 | `text-properties`, `font-options`, `select`, `number-field` | 글 구역 전체인가, 글꼴 축만인가, 값 하나인가. |
| 움직임과 방향 | `easing-curve`, `angle-dial`, `number-field`, `slider` | 곡선을 그림으로 다루는가. 각도인가. |
| 속성 묶음을 패널에 쌓는다 | `property-stack`, `stack-row`, `accordion`, `section-header`, `side-panel`, `inspector-bindings` | 겹이 쌓이는 목록인가, 접는 구역인가. 토큰과 묶인 값을 보이는가. |
| 디자인 토큰을 보인다 | `color-tile`, `alias-chain`, `token-diff`, `inspector-bindings`, `badge` | 값과 대비인가, 가리키는 사슬인가, 바뀐 전후인가, 묶인 속성인가. |
| 테마를 고른다 | `theme-gallery`, `choice-tiles`, `select` | 미리보기 그림이 필요한가. 이름만으로 고르는가. |
| 검사와 접근성 | `policy-findings`, `reading-order`, `color-tile`, `alert` | 여러 건의 결과인가. 읽는 순서를 바꾸는가. 대비 값 하나인가. |
| 캔버스 위의 표시 | `canvas-selection`, `canvas-guide`, `canvas-ruler`, `frame-label`, `canvas-comment` | 선택인가, 안내선인가, 눈금인가, 이름표인가, 사람이나 에이전트의 말인가. |
| 캔버스 위의 조작 도구 | `floating-bar`, `number-stepper`, `icon-button`, `toggle-group` | 떠 있는 틀인가. 확대 비율인가. 도구 하나를 고르는가. |
| 레이어 구조 | `layer-tree`, `list`, `list-navigation` | 캔버스 객체의 계층인가. 숨김, 잠금, 순서 바꾸기가 필요한가. |

#### 3단계: 하나로 정하기

- 후보가 둘 이상 남으면 3.3절의 판단표를 본다. 판단표가 없는 갈래는 후보를 `caustic show <id…> --depth full`로 펼쳐 `consider`와 `guidance`를 읽는다.
- 후보 묶음에 범용 프리미티브와 그 상황을 위한 복합 컴포넌트가 함께 있으면 복합 컴포넌트를 먼저 본다(3.1절의 4).
- 정한 뒤에는 놓일 자리를 확인한다. `caustic list --placement <자리>`로 그 자리에 흔히 놓이는 컴포넌트인지 본다.

#### 표에 없는 상황에 응용하기

표의 상황과 똑같지 않아도 된다. 가장 가까운 줄을 찾고, 아래 질문에 내 상황을 대입하면 같은 갈래의 다른 상황에서도 후보를 가를 수 있다. 가르는 신호는 대부분 이 질문들의 변형이다.

| 질문 | 답에 따라 갈리는 쪽 |
|---|---|
| 누른 뒤에 무엇이 남는가 | 아무것도 남지 않으면 명령, 값이 남으면 선택이나 입력, 보이는 내용이 바뀌면 이동이다. |
| 몇 개인가 | 적으면 모두 펼쳐 보이고, 많으면 닫아 두거나 검색하게 한다. 선택지는 다섯 개와 일곱 개쯤이 경계다. |
| 늘 보여야 하는가 | 늘 보이면 그 자리에 놓는 컴포넌트, 필요할 때만이면 오버레이나 접는 컴포넌트다. |
| 언제 적용되는가 | 바로 적용되면 스위치나 토글 계열, 저장할 때 적용되면 양식 컨트롤이다. |
| 얼마나 남아 있는가 | 상황이 바뀔 때까지 남으면 그 자리의 알림, 스스로 사라지면 떠오르는 알림이다. |
| 하던 일을 멈춰야 하는가 | 멈춰야 하면 화면을 가리는 오버레이, 아니면 흐름 안이나 옆에 둔다. |
| 내용의 모양이 무엇인가 | 한 줄, 이름과 값의 짝, 여러 열, 계층, 시간 순서에 따라 표시 컴포넌트가 갈린다. |
| 어디에 놓이는가 | 양식, 도구 줄, 행 안, 옆 패널, 작업면 위에 따라 같은 일도 다른 컴포넌트가 맞는다. |
| 양을 아는가 | 알면 진행 정도를, 모르면 도는 표시나 자리 표시를 쓴다. |
| 범위가 어디까지인가 | 칸 하나, 항목 하나, 영역, 화면 전체에 따라 알림과 라벨을 붙이는 곳이 달라진다. |
| 누가 만든 내용인가 | 에이전트가 만들거나 묻는 것이면 에이전트 갈래를 먼저 본다. |
| 그 상황을 위한 컴포넌트가 이미 있는가 | 있으면 프리미티브를 조립하지 않는다. `caustic find`로 한 번 더 찾는다. |

질문에 답해도 후보가 없으면 6.4절로 간다.

### 3.3 헷갈리는 묶음

3.2절에서 후보 묶음까지 좁힌 뒤, 마지막 하나를 가를 때 보는 표다. 표의 한 줄은 그 상황에서 먼저 볼 컴포넌트이고, 카탈로그의 `consider`가 같은 판단을 컴포넌트마다 적어 둔다.

**명령.**

| 상황 | 컴포넌트 |
|---|---|
| 글 라벨이 있어야 뜻이 통한다 | `button` |
| 아이콘만으로 뜻이 통하고 자리가 좁다 | `icon-button` |
| 관련 명령 몇 개가 한 줄에 늘 보여야 하고, 눌린 상태는 남지 않는다 | `button-group` |
| 누르면 켜진 상태로 남는다 | 명령이 아니라 선택이다. `toggle-group` |
| 명령이 많거나 가끔 쓰여서 접어 둔다 | `menu` |
| 줄 전체가 누를 대상이다 | `list-row-button` |
| 작업면 위에 떠 있는 도구 줄이다 | `floating-bar` |
| 앱 전체의 명령을 검색해 실행한다 | `command-palette` |

**오버레이.** 위에서부터 묻고, 처음 "그렇다"가 나오는 줄을 쓴다.

| 질문 | 그렇다면 |
|---|---|
| 읽기만 하는 짧은 이름이나 단축키인가 | `tooltip` |
| 명령이나 선택지의 목록인가 | `menu` |
| 눌러서 여는, 조작할 수 있는 작은 패널인가 | `popover` |
| 하던 일을 멈추고 결정이나 짧은 입력을 받아야 하는가 | `dialog` |
| 화면 가장자리에서 열리고 뒤 화면이 보여야 하는가 | `sheet` |
| 옆에 계속 붙어 있어야 하는가 | 오버레이가 아니다. `side-panel` |
| 어디서든 단축키로 불러 명령을 검색하는가 | `command-palette` |
| 캔버스 위에 떠 있는 도구 줄인가 | `floating-bar` |

결정이 필요 없는 알림에 `dialog`를 쓰지 않는다. 그런 알림은 `alert`나 `toast`가 맡는다.

**선택.**

| 상황 | 컴포넌트 |
|---|---|
| 켜고 끄며, 바로 적용된다 | `switch` |
| 켜고 끄며, 저장할 때 적용된다. 또는 여럿을 고른다 | `checkbox` |
| 하나를 고르고, 선택지가 늘 보여야 한다 | `radio-group` |
| 선택지마다 설명이나 값이 붙거나 누를 자리가 커야 한다 | `choice-group` |
| 짧은 선택지 몇 개를 같은 크기 타일로 보여 준다 | `choice-tiles` |
| 짧은 보기나 모드 둘에서 다섯 개를 그 자리에서 바꾼다 | `segmented-control` |
| 아이콘 토글 여럿을 한 줄에 둔다 | `toggle-group` |
| 필터나 빠른 선택지를 작은 조각으로 둔다 | `chip` |
| 일곱 개쯤까지의 값을 닫힌 칸에서 고른다 | `select` |
| 선택지가 많아 적어서 걸러야 한다 | `combobox` |
| 자유로운 값 여럿을 적어 넣는다 | `tag-input` |
| 고르면 아래 내용 전체가 바뀐다 | 선택이 아니라 이동이다. `tabs` |

**글 입력.**

| 상황 | 컴포넌트 |
|---|---|
| 자유로운 글 한 줄 | `input` |
| 한 줄을 넘을 수 있는 글 | `textarea` |
| 적은 글을 목록의 제안과 맞춘다 | `combobox` |
| 짧은 값을 여러 개 적어 넣는다 | `tag-input` |
| 자릿수마다 칸이 나뉜 코드 | `otp-input` |
| 에이전트에게 보내는 말이고 보내기, 첨부, 모드가 붙는다 | `composer` |

라벨, 도움말, 오류는 어느 쪽이든 `field`로 감싸서 붙인다.

**숫자.**

| 상황 | 컴포넌트 |
|---|---|
| 정확한 값을 적거나 끌어서 바꾼다 | `number-field` |
| 작은 수량을 빼기와 더하기 단추로 바꾼다 | `number-stepper` |
| 범위 안에서 위치로 가늠해 고른다 | `slider` |
| 방향이나 회전을 돌려서 정한다 | `angle-dial` |

**알림과 기다림.**

| 상황 | 컴포넌트 |
|---|---|
| 지금 맥락에 관한 알림이고, 상황이 바뀔 때까지 남아야 한다 | `alert` |
| 방금 한 동작의 결과를 짧게 알리고 스스로 사라진다 | `toast` |
| 영역에 아직 아무것도 없고, 다음에 할 일을 알려야 한다 | `empty-state` |
| 얼마나 진행됐는지 안다 | `progress` |
| 얼마나 걸릴지 모른다 | `loading-indicator` |
| 내용이 오는 중이고 배치를 이미 안다 | `skeleton` |
| 일하는 중임을 글 한 줄로 조용히 알린다 | `shimmer-text` |
| 항목 하나의 상태를 짧게 붙인다 | `badge` |

한 영역에는 로딩 신호를 하나만 둔다. 양을 모르는데 숫자를 지어내지 않는다.

**이동.**

| 상황 | 컴포넌트 |
|---|---|
| 한 제목 아래의 형제 패널 몇 개를 오간다 | `tabs` |
| 옆 기둥에 갈 곳을 여럿 늘어놓는다 | `list-navigation` |
| 계층에서 위로 올라간다 | `breadcrumb` |
| 긴 결과를 쪽으로 넘긴다 | `pagination` |
| 정해진 순서의 단계를 보여 준다 | `stepper`. 이미 일어난 일의 기록이면 `timeline` |

**목록과 표.**

| 상황 | 컴포넌트 |
|---|---|
| 한 대상의 사실을 이름과 값으로 보여 준다 | `list-description` |
| 여러 대상을 열로 비교하거나 정렬한다 | `table` |
| 같은 모양의 행이 이어지고 열이 필요 없다 | `list` |
| 행이 갈 곳이다 | 표시가 아니라 이동이다. `list-navigation` |
| 시간 순서가 뜻이 있다 | `timeline` |
| 계층이 있다 | 실행 단계는 `activity-tree`, 디자인 레이어는 `layer-tree` |
| 행마다 라벨과 컨트롤이 짝을 이룬다 | `settings-list` |
| 짧은 상태나 개수를 한 항목에 붙인다 | `badge`. 누르거나 지울 수 있으면 `chip` |

**묶음.**

| 상황 | 컴포넌트 |
|---|---|
| 제목만 있으면 되고 면이 필요 없다 | `section-header`와 맨 내용. 면이 없어도 읽히면 감싸지 않는다 |
| 관련 내용을 머리, 본문, 바닥이 있는 한 면에 묶는다 | `card` |
| 숫자 하나나 짧은 목록을 안쪽으로 파인 판에 강조한다 | `well-card` |
| 카드 전체가 링크 하나이거나 동작 하나다 | `app-tile` |
| 같은 모양의 행이 이어진다 | 묶음이 아니라 목록이다. 위의 목록과 표를 본다 |
| 카드가 선택지다 | 묶음이 아니라 선택이다. `choice-group`이나 `choice-tiles` |
| 긴 내용을 제목 달린 구역으로 접는다 | `accordion` |
| 화면 옆에 붙은 영역의 틀이다 | `side-panel` |

카드 안에 카드를 넣지 않는다. 화면 전체를 `card`와 `button`만으로 채웠다면 `table`, `list`, `section-header`, `side-panel`이 더 맞는 영역이 있는지 다시 본다.

## 4. 스타일 축

스타일 축은 모양을 고르는 prop이다. 같은 이름은 어느 컴포넌트에서나 같은 뜻이다. 값이 가리키는 수치는 FOUNDATION.md의 "Style props 규격"에 있다.

### 4.1 축의 뜻

| 축 | 뜻 | 공용 값 |
|---|---|---|
| `variant` | 면을 그리는 방식, 곧 강조의 세기다. 모양만 정하고 구조는 바꾸지 않는다. | `solid`, `subtle`, `soft`, `outline`, `ghost` |
| `size` | 높이, 여백, 글, 아이콘이 함께 바뀌는 크기 단계다. | `xs`, `sm`, `md`, `lg`, `xl` |
| `radius` | 모서리 반경이다. 모서리 토큰 이름을 그대로 쓴다. | `none`, `xs`, `sm`, `md`, `lg`, `xl`, `full` |
| `tone` | 상태의 뜻을 싣는 색이다. 꾸밈으로 쓰지 않는다. | `neutral`, `success`, `warning`, `danger`, `info` |
| `gap` | 나열한 항목 사이의 간격이다. | `auto`, `none`, `xs`, `sm`, `md`, `lg`, `xl` |
| `shadow` | 떠 있는 높이다. | `none`, `sm`, `md`, `lg` |

`variant` 다섯 값은 강조가 센 순서다.

| 값 | 그리는 방식 | 흔한 쓰임 |
|---|---|---|
| `solid` | 진한 면을 채운다. | 한 화면의 주 동작 하나, 켜진 상태 |
| `subtle` | 옅은 면에 1px 테두리를 더한다. | 면과 경계가 모두 필요한 보조 요소 |
| `soft` | 옅은 면만 채운다. | 조용한 채움, 파인 칸 |
| `outline` | 면 없이 테두리만 그린다. | 주 동작 옆의 보조 동작 |
| `ghost` | 올리기 전에는 면도 테두리도 없다. | 도구 줄과 행 안의 조용한 동작 |

구조를 고르는 축은 이름이 따로 정해져 있다: `placement`(위치), `orientation`(방향), `layout`(안쪽 배치), `kind`(내용의 종류), `status`(진행 상태). 컴포넌트가 실제로 받는 축과 값, 기본값은 `caustic show <id> --depth api`가 말한다.

### 4.2 어떤 컴포넌트가 어떤 축을 가지는가

| 축 | 단일형 프리미티브 | 컨테이너형 프리미티브 | 복합 컴포넌트 |
|---|---|---|---|
| `variant` | 면이 있으면 공용 다섯 값을 모두 받는다. | 공용 값 가운데 서로 다르게 그려지는 값을 받는다. 그 컴포넌트에만 있는 모양은 이름 붙인 고유 값으로 둔다(예: `tabs`의 `underline`). | 두지 않는다. 기본 디자인 하나를 쓴다. |
| `size` | 받는다. | 행 높이나 밀도가 바뀌면 받는다. | 밀도가 실제로 달라지는 컴포넌트만 받는다. |
| `radius` | 면이 있으면 받는다. `full`도 받는다. | 받되 `full`은 받지 않는다. | 디자인이 정한 값을 쓴다. 바꿀 이유가 있는 컴포넌트만 받는다. |
| `tone` | 상태를 알리는 프리미티브(피드백 분류와 `badge`)가 받는다. | 상태를 알리는 프리미티브(`alert`, `toast`, `empty-state`)가 받는다. | 두지 않는다. 행 하나의 상태는 그 행의 prop으로 준다. |
| `gap` | 해당 없음 | 항목을 나열하면 받는다. | 항목을 나열하면 받는다. |
| `shadow` | 받지 않는다. | 떠 있는 컴포넌트만 받는다. | 떠 있는 컴포넌트만 받는다. |

- **프리미티브는 공용 값 집합을 지원한다.** 단추, 입력란, 선택 칸, 배지, 칩처럼 면이 있는 프리미티브는 `variant` 다섯 값을 모두 받는다. 그 컴포넌트에서 다르게 그릴 수 없는 값만 빠진다. 면이 없는 프리미티브(`separator`, `skeleton`, `caption`, `shimmer-text`)는 `variant`가 없거나 구분되는 값만 가진다.
- **복합 컴포넌트는 기본 디자인 하나를 가진다.** `card`, `well-card`, `composer`, 속성 편집기 같은 복합 컴포넌트에서 `variant`를 고르려 하지 않는다. 다르게 보여야 하면 6절의 방법으로 조립하거나, 프리미티브로 내려가 직접 짠다.
- **컨트롤의 `tone`.** 위험한 동작을 나타내는 단추처럼 컨트롤이 `tone`을 받을지는 정해지지 않았다. `[결정 필요: 3]` 정해질 때까지는 `caustic show`가 보여 주는 값을 따른다.

### 4.3 상태

- 상태(올림, 누름, 선택, 포커스, 비활성, 오류)는 컴포넌트가 스스로 그린다. 클래스로 상태 색을 덧칠하지 않는다.
- 상태 신호는 `variant`와 `tone`이 달라도 같은 모양이다. 스위치 손잡이, 체크 표시, 선택 윤곽, 오류 테두리는 면이 바뀌어도 그대로다.
- 상태 색(`success`, `warning`, `danger`, `info`)은 상태를 뜻할 때만 쓴다. 강조는 색이 아니라 `variant="solid"`가 맡는다.
- 상태를 색으로만 전하지 않는다. 글이나 아이콘으로도 말한다.
- 입력란은 포커스를 칸 전체의 변화로 보이고, 다른 컨트롤은 키보드 포커스일 때 바깥 링을 보인다. 직접 만든 요소도 같은 방식(`focus-ring`, `focus-field`)을 쓴다.

## 5. 디자인 확인하기

### 5.1 보는 곳

문서 사이트의 컴포넌트 페이지(`#/c/<id>`)는 컴포넌트를 실제로 그려서 보여 준다. 저장소에서는 `pnpm docs:dev`로 띄운다.

| 구역 | 보여 주는 것 | 쓰는 때 |
|---|---|---|
| Playground | 축과 상태를 직접 바꿔 가며 한 개를 그린다. | 내가 쓰려는 조합이 어떻게 보이는지 볼 때 |
| Variants & sizes | 축의 값마다 나란히 그린다. | 값 사이의 차이를 비교해 고를 때 |
| Examples | 실제 쓰임을 재현한 예시다. | 검증된 배치를 그대로 가져올 때 |
| Anatomy | 슬롯의 구조를 나무로 보여 준다. | 부품 이름과 포함 관계를 볼 때 |
| Keyboard | 키와 동작을 짝지어 보여 준다. | 키 처리를 직접 더하기 전에 이미 있는지 볼 때 |
| For agents | 언제 쓰고 어떤 값이 어떤 상황에 맞는지 적은 글이다. | 고르기 전에 읽는다 |

화면을 띄울 수 없으면 `caustic show <id> --depth full`의 예시 코드와 안내를 읽는다. 토큰의 실제 값은 문서 사이트의 `#/foundation/<묶음>` 페이지(`color`, `typography`, `space`, `radius`, `sizes`, `elevation`, `motion` 등)에서 본다.

### 5.2 내 화면에서 볼 것

화면을 그린 뒤 확대해서 아래를 본다.

| 볼 것 | 맞는 상태 |
|---|---|
| 아이콘과 글 한 줄 | 아이콘 중심과 글 중심이 맞는다. 아이콘 상자의 높이가 옆 글의 줄 높이와 같다. |
| 여러 줄이 될 수 있는 글 옆의 아이콘 | 아이콘이 첫 줄에 맞는다. 묶음 전체의 가운데에 놓이지 않는다. |
| 높이가 정해진 컨트롤 안의 글 | 글이 컨트롤 높이 안에서 가운데에 있고, 줄 높이가 컨트롤을 밀어 키우지 않는다. |
| 크기가 다른 글이 한 줄에 있을 때 | 기준선이 맞는다. |
| 같은 종류의 줄 | 시작선, 기준선, 끝선이 서로 맞는다. |
| 형제 사이 간격 | `gap`으로 띄웠고 요소마다 margin을 붙이지 않았다. |
| 구역 사이 간격 | 한 화면에서 간격 토큰 한 단계로 통일했다. |
| 글과 아이콘 크기 | 아이콘이 옆 글의 줄 높이보다 크지 않다. 기능을 하는 글이 11px보다 작지 않다. |
| 깊이 | 놓인 면은 1px 선 하나만, 뜬 면은 높이 그림자 하나만 가진다. 둘을 함께 쓰지 않는다. |
| 모서리 | 안쪽 반경이 바깥 반경보다 크지 않다. |
| 주 동작 | 한 영역에 `solid` 주 단추가 하나다. |
| 빈 상태, 로딩, 오류 | 데이터가 없을 수 있는 영역마다 있다. |
| 라이트와 다크 | 두 테마에서 모두 읽힌다. `dark:` 변형 없이 토큰만으로 바뀐다. |

### 5.3 `caustic check`

코드를 쓴 뒤 `caustic check <파일…>`을 돌린다. 오류는 모두 고친다. 경고는 읽고 고치거나, 남기는 이유를 말한다. 찾은 문제마다 규칙 이름과 고치는 방법이 붙는다.

| 규칙 | 잡는 것 |
|---|---|
| `token-unknown-class` | 토큰에 없는 유틸리티 클래스 |
| `token-literal` | 직접 적은 색, 길이 같은 값 |
| `token-dark-variant` | `dark:` 변형 |
| `component-unknown` | 없는 컴포넌트 |
| `prop-unknown`, `prop-invalid-value`, `prop-deprecated` | 없는 prop, 받지 않는 값, 없어질 prop |
| `prop-missing-label` | 라벨이 필요한데 없는 컴포넌트 |
| `compose-outside-parent` | 부모 밖에 놓인 부품 |
| `compose-reinvented` | 이미 있는 컴포넌트를 손으로 다시 만든 것 |

종료 코드 0은 통과, 1은 고칠 것이 있음, 2는 카탈로그나 입력을 읽지 못한 환경 문제다. 검사는 코드만 본다. 정렬과 간격은 5.2절대로 눈으로 본다.

## 6. 조립과 변형

### 6.1 부품과 슬롯

- **부품은 부모 안에 둔다.** 부품 이름은 부모 이름으로 시작한다(`Card`와 `CardHeader`, `Tabs`와 `TabsList`). 부품의 prop은 그 부품에 준다.
- **내용은 슬롯으로 넣는다.** `leading`, `trailing`, `footer` 같은 슬롯 prop에 다른 Caustic 컴포넌트를 넣는다. 카드 귀퉁이의 메뉴는 `trailing={<Menu … />}`로 넣고, 열림 상태는 `Menu`가 관리한다.
- **동작은 그 동작을 가진 컴포넌트가 맡는다.** 단추는 `Button`을, 메뉴는 `Menu`를 쓴다. 컨테이너 안에 `<button>`을 직접 그리지 않는다.
- **조립된 것은 다시 조립하지 않는다.** `caustic show --depth full`의 `uses`에 나오는 부품은 그 컴포넌트가 이미 품고 있다.
- **상태는 한 가지 방식으로 준다.** 값은 `value`, `defaultValue`, `onValueChange`, 열림은 `open`, `defaultOpen`, `onOpenChange`, 체크는 `checked`, `defaultChecked`, `onCheckedChange`다. 제어 prop과 기본값 prop을 한 인스턴스에 함께 쓰지 않는다.
- **아이콘만 있는 컨트롤에는 라벨을 준다.** 키보드 동작은 컴포넌트에 들어 있으므로 같은 키 처리를 다시 달지 않는다.

### 6.2 배치

Caustic은 `Box`나 `Stack` 같은 배치 전용 컴포넌트를 두지 않는다. 배치는 flex와 grid 유틸리티로 직접 짠다.

- 간격은 의미 간격 토큰을 쓴다: 아이콘과 글은 `gap-xs`, 한 줄 안의 항목은 `gap-sm`, 카드 안의 묶음은 `gap-md`, 카드와 블록은 `gap-lg`, 구역은 `gap-xl`, 화면의 큰 영역은 `gap-2xl`이다. 유틸리티 이름은 `caustic tokens spacing`으로 확인한다.
- 안쪽 여백은 `pad-card`, `pad-panel`, `pad-page`를 쓴다.
- 구조를 맡는 컴포넌트는 `section-header`, `screen-header`, `separator`, `scroll-area`, `side-panel`, `resize-handle`이다. 화면 종류별 영역 구성은 `caustic recipes`가 보여 준다.

### 6.3 바꿔 쓰기

덜 건드리는 방법부터 쓴다.

1. **축을 고른다.** `variant`, `size`, `radius`로 원하는 모양이 나오는지 먼저 본다.
2. **슬롯과 부품으로 내용을 바꾼다.**
3. **바깥 배치만 클래스로 준다.** 컴포넌트에 주는 `className`은 너비, 바깥 자리, grid 배치처럼 놓이는 방식에만 쓴다. 토큰 유틸리티만 쓴다.
4. **안쪽 모양은 덮어쓰지 않는다.** 색, 여백, 글 단계, 모서리를 클래스로 덮어쓰면 상태와 대비, 크기 단계가 깨진다. 원하는 모양이 축에 없으면 6.4절로 간다.

### 6.4 맞는 컴포넌트가 없을 때

| 상황 | 할 일 |
|---|---|
| 있는 컴포넌트 여럿을 놓으면 된다 | 조립한다. 새 컴포넌트를 만들지 않는다. |
| 복합 컴포넌트가 거의 맞지만 디자인이 달라야 한다 | 복합 컴포넌트를 비틀지 않는다. 그 컴포넌트가 쓰는 프리미티브로 내려가 직접 조립한다. |
| 맞는 프리미티브가 없다 | 토큰과 flex, grid로 가장 작은 것을 직접 만든다. 무엇을 찾았고 왜 맞지 않았는지 한 줄로 남긴다. |
| 같은 조립이 여러 화면에 되풀이된다 | 제품 코드 안에서 컴포넌트로 묶는다. |
| 다른 제품에서도 쓸 범용 부품이고, 자기 동작이나 접근성 계약이 있다 | Caustic에 새 컴포넌트를 제안한다(7절). |

컴포넌트를 그 뜻과 다르게 쓰는 것보다 작게 직접 만드는 편이 낫다. 반대로, 이미 있는 컴포넌트를 손으로 다시 만들지 않는다.

## 7. 만드는 규칙

여기부터는 Caustic 컴포넌트를 새로 만들거나 고치는 사람과 에이전트가 지키는 규칙이다. 규칙마다 이유와 확인하는 방법을 적었다. 코드 형식과 절차는 CONTRIBUTING.md가 정한다. 규칙과 컴포넌트 코드가 다르면 코드를 규칙에 맞춘다.

### 7.1 계층과 축

**B1. 계층을 먼저 정한다.** 새 컴포넌트가 프리미티브인지 복합 컴포넌트인지 2.2절의 질문으로 정하고, 4.2절 표에서 그 계층이 가지는 축만 둔다.
- 이유: 계층이 정해지지 않으면 축을 기계적으로 붙이게 되고, 쓰는 쪽은 어디까지 바꿔도 되는지 알 수 없다.
- 확인: 스펙의 `variants`가 4.2절 표와 맞는지 본다.

**B2. 면이 있는 프리미티브는 공용 `variant` 집합을 지원한다.** `solid`, `subtle`, `soft`, `outline`, `ghost`를 모두 구현한다. 값을 뺄 때는 그 컴포넌트에서 다르게 그릴 수 없는 이유를 스펙의 `description`에 적는다. `soft`를 두면 `subtle`도 둔다.
- 이유: 프리미티브는 어느 화면에나 놓인다. 화면마다 필요한 강조가 다르므로 같은 값 집합을 어디서나 쓸 수 있어야 한다.
- 확인: 문서 페이지의 Variants & sizes에서 다섯 값이 모두 그려지는지 본다.

**B3. 복합 컴포넌트는 기본 디자인 하나다.** 기준이 되는 디자인을 하나 정하고 그대로 구현한다. 서로 다른 디자인 여럿을 `variant`로 접어 넣지 않고, 간격이나 글 단계를 부분만 바꾸는 꾸밈 prop을 열지 않는다. 따로 설계한 디자인이 둘 필요하면 이름 붙인 값으로 두고 스펙에 이유를 적는다.
- 이유: 복합 컴포넌트는 배치, 글, 간격이 서로 맞물려 있다. 축을 열면 설계하지 않은 조합이 생기고 그 조합은 대개 어긋난다.
- 확인: 스펙의 `variants`에서 모양 축의 값 수를 센다. 값이 여럿이면 값마다 설계한 예시가 있는지 본다.

**B4. 축의 값마다 눈에 보이는 차이가 있다.** 두 값이 같은 모양으로 그려지면 값을 지우거나 실제 단계를 만든다.
- 이유: 차이가 없는 값은 고를 근거가 없다.
- 확인: Variants & sizes에서 값마다 높이, 글 크기, 면을 잰다. 두 값에서 같은 수치가 나오면 고친다.

**B5. `variant`는 모양만 정한다.** 위치, 여백, 벽에 붙는지 떠 있는지 같은 구조 선택은 별도 prop으로 둔다.
- 이유: 구조가 `variant`에 섞이면 값이 조합으로 불어나고 다른 축과 겹친다.
- 예: `separator`의 `variant`는 선의 세기만 정하고, 선 양옆 여백은 `spacing`이 정한다.
- 확인: `grep -nE "(floating|attached|compact|inline)" packages/react/src/components/*/*.variants.ts`로 구조를 가리키는 값 이름을 찾는다.

**B6. 상태 신호는 `variant`와 `tone`이 달라도 같다.**
- 이유: 켜짐, 선택, 오류는 사람이 읽는 신호다. 면이 바뀐다고 신호가 바뀌면 다시 배워야 한다.
- 확인: 상태 예시를 `variant`마다 나란히 놓고 손잡이, 체크, 선택 윤곽의 모양을 비교한다.

**B7. 다른 동작은 다른 컴포넌트다.** 플래그 하나로 동작이 갈리면 둘로 나눈다. 거의 같은 컴포넌트 둘은 합친다.
- 이유: 한 컴포넌트가 두 동작을 맡으면 prop이 서로 조건부가 되어 문서로 설명하기 어렵다.
- 예: 양을 아는 진행은 `progress`가, 모르는 진행은 `loading-indicator`가 맡는다. 단추로 올리고 내리는 수량 칸은 `number-field`의 모드가 아니라 `number-stepper`다.
- 확인: 한 prop을 켜면 다른 prop이 뜻을 잃는 짝이 있는지 본다.

### 7.2 prop

**B8. 모양이나 동작에 닿지 않는 prop은 두지 않는다.**
- 이유: 아무것도 바꾸지 않는 prop은 API만 넓힌다.
- 확인: prop이 클래스, `data-*` 속성, 동작 가운데 어디에 닿는지 따라가 본다.

**B9. 항목을 나열하는 컴포넌트는 간격 prop을 가진다.** 이름은 무엇의 간격인지 말한다(`gap`, `itemGap`, `spacing`). 값은 공용 `gap` 집합을 쓴다.
- 이유: 간격이 고정이면 쓰는 쪽이 margin으로 덮어쓰게 된다.
- 확인: 목록, 타임라인, 묶음 컴포넌트의 스펙에 간격 축이 있는지 본다.

**B10. 이름은 실제 역할을 말한다.**
- 이유: 이름이 하는 일과 다르면 사람도 에이전트도 잘못 고른다.
- 확인: 카탈로그의 `intent` 한 문장과 이름을 나란히 읽는다. 어긋나면 이름을 고친다.

**B11. `tone`은 상태의 뜻만 싣는다.** 상태를 알리는 컴포넌트(피드백 분류와 `badge`)가 가진다. 레이아웃, 목록, 카드, 편집기는 가지지 않는다. 컨트롤은 `[결정 필요: 3]`이다.
- 이유: 상태 색이 꾸밈으로 쓰이면 색이 신호가 아니게 된다.
- 확인: `grep -lE "^\s*tone\??:" packages/react/src/components/*/*.tsx`로 `tone`을 가진 컴포넌트를 뽑아 피드백 분류와 `badge`에 드는지 비교한다.

**B12. 행의 prop과 컨테이너의 prop을 나눈다.** 행 하나에 속한 상태(심각도, 경고, 올리기 진행)는 행 prop이다.
- 이유: 한 prop이 어디에 적용되는지 알 수 없으면 쓰는 쪽이 추측한다.
- 예: `policy-findings`는 심각도를 행마다 받고, `file-upload`는 진행 상태를 파일 줄마다 받는다.
- 확인: 컨테이너의 prop 목록에 `severity`, `warning`, `status`처럼 행 하나를 가리키는 이름이 있는지 본다.

**B13. 동작은 그 동작을 가진 컴포넌트에 둔다.** 컨테이너는 자리(슬롯)만 준다. 메뉴의 열림, 단추의 문구를 컨테이너 prop으로 품지 않는다.
- 이유: 한 동작이 두 곳에 있으면 서로 어긋난다.
- 예: `app-tile`은 `trailing` 자리만 열고, 거기에 놓인 `Menu`가 자기 열림 상태를 관리한다.
- 확인: `grep -n "<button" packages/react/src/components/*/*.tsx`로 직접 그린 단추를 찾는다. 컨테이너에 `open`, `onOpenChange`가 있는지 본다.

**B14. `shadow`는 떠 있는 컴포넌트만 가진다.** 그림자가 부품 하나에 속하면 그 부품에 적용한다.
- 이유: 깊이 표시는 하나다. 놓인 면은 1px 선, 뜬 면은 높이 그림자다.
- 확인: `grep -lE "shadow\??:" packages/react/src/components/*/*.tsx`로 뽑아 오버레이 분류와 비교한다.

### 7.3 글, 아이콘, 간격

**B15. 고정폭 글꼴은 코드에만 쓴다.** 숫자 칸, 이름, 값은 부모 글꼴을 따른다. 자릿수를 맞춰야 하면 `tabular-nums`를 쓴다.
- 이유: 고정폭 글은 코드와 기계 출력의 신호다.
- 확인: `grep -l "font-mono" packages/react/src/components/*/*.ts packages/react/src/components/*/*.tsx | grep -v fixture`.

**B16. 글과 아이콘은 크기 단계마다 함께 바뀐다.** 크기가 커지면 높이만이 아니라 글 단계와 아이콘도 한 단계씩 오른다. 아이콘은 옆 글의 줄 높이보다 크지 않다.
- 이유: 높이만 바뀌는 크기는 큰 상자에 작은 글이 떠 있는 모양이 된다.
- 확인: 크기별 글 크기와 아이콘 크기를 표로 적는다.

**B17. 아이콘 상자의 높이는 옆 글의 줄 높이와 같다.** 정렬은 5.2절 표의 상태를 만든다. 글이 여러 줄이 될 수 있으면 아이콘을 첫 줄에 맞추고, 여러 줄 묶음에 `items-center`를 쓰지 않는다.
- 이유: 줄 높이 때문에 중심이 어긋나는 일이 가장 흔한 결함이다.
- 확인: 그린 뒤 확대해서 아이콘 중심과 글 중심의 차이를 잰다.

**B18. 형제는 `gap`으로 띄우고, 값은 토큰만 쓴다.** 요소마다 margin을 붙이지 않는다. 간격, 모서리, 글에 임의 값을 적지 않는다.
- 이유: margin은 순서가 바뀌거나 항목이 빠지면 간격이 깨진다.
- 확인: 게이트 G2가 토큰 밖의 값을 잡는다.

**B19. 가운뎃점을 구분자로 그리지 않는다.** 항목은 배치(`gap`)나 슬롯으로 나눈다.
- 이유: 구분 문자는 줄바꿈과 정렬을 깨고, 화면 낭독기가 읽는다.
- 확인: `grep -rn "$(printf '\302\267')" packages/react/src/components --include=*.tsx | grep -v fixture`.

**B20. 움직임은 모션 토큰을 쓰고 할 일이 있어야 한다.** `prefers-reduced-motion`에서 멈춘다. 목표를 넘었다 돌아오는 움직임을 허용할지는 정해지지 않았다. `[결정 필요: 4]`
- 이유: 장식으로 도는 움직임은 주의를 빼앗고, 길이와 곡선이 제각각이면 화면이 한 제품으로 읽히지 않는다.
- 확인: 길이와 곡선이 토큰인지, 움직임 줄이기에서 꺼지는지 본다.

### 7.4 범위와 품질

**B21. 라이브러리에는 다시 쓰이는 부품만 둔다.** 한 제품의 한 화면에서만 쓰이는 부품은 그 제품 코드에 둔다. 구조 프리미티브(`separator`, `scroll-area`, `resize-handle`)는 구조 prop만 가진다.
- 이유: 한 곳에서만 쓰는 부품을 품으면 라이브러리가 한 제품의 사본이 된다.
- 확인: 그 컴포넌트를 쓸 두 번째 화면을 말할 수 있는지 묻는다.

**B22. 디자인 품질은 의도해서 만든다.** 형태를 단순하게 하고, 간격을 재서 정하고, 조작하는 컴포넌트에는 올림, 누름, 값 변화에 짧은 반응을 준다. 같은 계열의 다른 컴포넌트와 면, 높이, 글 단계를 맞춘다(칩은 배지와, 값 칸은 입력란과).
- 이유: 규칙을 지키는 것만으로는 디자인이 좋아지지 않는다.
- 확인: 같은 계열 컴포넌트를 한 화면에 나란히 그려 본다.

### 7.5 점검표

컴포넌트를 넘기기 전에 묻는다. 아니오가 나오면 해당 규칙으로 돌아간다.

| 질문 | 규칙 |
|---|---|
| 계층이 정해졌고, 그 계층의 축만 있는가 | B1 |
| 프리미티브라면 공용 `variant`를 지원하는가. 복합 컴포넌트라면 기본 디자인 하나인가 | B2, B3 |
| 축의 값마다 눈에 보이게 다른가. 크기마다 글과 아이콘이 함께 바뀌는가 | B4, B16 |
| `variant`에 구조 선택이 섞이지 않았는가 | B5 |
| 상태 신호가 `variant`와 `tone`이 바뀌어도 같은가 | B6 |
| 다른 동작을 플래그로 접지 않았는가 | B7 |
| 아무것도 바꾸지 않는 prop이 없는가. 이름이 역할을 말하는가 | B8, B10 |
| 나열하는 컴포넌트에 간격 prop이 있는가 | B9 |
| `tone`과 `shadow`가 가져야 할 컴포넌트에만 있는가. 행의 상태가 행 prop인가 | B11, B12, B14 |
| 다른 컴포넌트의 동작을 품고 있지 않은가 | B13 |
| 고정폭 글꼴이 코드에만 있는가. 가운뎃점 구분자가 없는가 | B15, B19 |
| 아이콘과 글의 중심이 맞는가. 형제를 `gap`으로 띄웠는가 | B17, B18 |
| 움직임이 토큰을 쓰고 움직임 줄이기에서 멈추는가 | B20 |
| 두 번째로 쓰일 화면이 있는가. 같은 계열과 나란히 놓아도 어울리는가 | B21, B22 |
| 카탈로그 항목(`intent`, `roles`, `consider`)을 썼는가 | CONTRIBUTING.md |
