# 컴포넌트 묶음: active와 reserve

결정 D4(Fresnel `docs/review/design-system/caustic-plan.md`)에 따라 Caustic 컴포넌트 131개를 두 묶음으로 나눈다. 이 목록은 2026-11-25에 Fresnel 소스를 읽어 뽑았고, 2026-11-26에 4단계 컴포넌트 131개를 더했다. 2026-11-27에 `dot-orb`, `drawn-check`, `kind-glyph`, `kind-tile`, `info-tip`, `confirm-dialog`, `form-layout` 7개를 뺐다(아래 "뺀 컴포넌트"). 같은 날 카드 분리로 `link-card`, `add-card`, `well-card` 3개를 active에 더했다(아래 "카드 분리"). 같은 날 검토 3차(카드)에서 `link-card`, `add-card`, `notice-card` 3개를 뺐다(아래 "검토 3차 (카드)"). 같은 날 검토 2차에서 `number-stepper`, `percent-field` 2개를 active에 더하고 `zoom-control` 1개를 뺐다(아래 "숫자 입력 분리"). 검토 3차(숫자·입력)에서 `percent-field`를 active에서, `hex-input`을 reserve에서 지웠다(아래 "검토 3차 (숫자·입력)"). 검토 4차(삭제)에서 reserve 17개를 지웠다(아래 "검토 4차 (삭제)").

## 뽑은 방법

- Fresnel의 `apps`, `packages`, `plugins` 아래 `.ts`, `.tsx`에서 `@caustic/react` import 이름을 모았다.
- 각 이름을 `packages/react/src/components/<id>/index.ts`의 export와 맞춰 컴포넌트로 바꿨다.
- 목업(`apps/desktop/mockups`)에서만 쓰는 컴포넌트는 reserve로 본다. 목업은 제품 화면이 아니다.
- `cn`, `ToneScope` 같은 공용 도구는 컴포넌트가 아니어서 세지 않는다.
- 4단계 컴포넌트 12개(`caption`부터 `shimmer-text`까지)는 아직 `@caustic/react`로 import되지 않는다. Fresnel 제품 화면이 같은 기능을 사본으로 쓰므로, 4단계에서 Caustic으로 옮기는 대상으로 보고 active에 넣었다(근거: Fresnel `docs/review/design-system/shared-components.md`, `settings.md`, `convo.md`). `shimmer-text`의 에이전트 빛 정의는 아직 정해지지 않았다(Fresnel `README.md` 5절 Q1, Q2).

## active (55개)

Fresnel 제품 화면이 쓰는 컴포넌트다. 3단계(기존 50개)와 4단계(12개 추가)에서 2.0 토큰으로 옮기고 기준 그림을 다시 승인한다.

`accordion`, `activity-tree`, `agent-request`, `alert`, `app-tile`, `badge`, `button`, `caption`, `card`, `checkbox`, `chip`, `choice-group`, `choice-tiles`, `code-diff`, `combobox`, `context-analytics`, `copy-line`, `dialog`, `empty-state`, `field`, `floating-bar`, `icon-button`, `input`, `kbd`, `list`, `list-description`, `list-navigation`, `list-row-button`, `loading-indicator`, `menu`, `message`, `number-field`, `number-stepper`, `popover`, `progress`, `radio-group`, `screen-header`, `scroll-area`, `section-header`, `segmented-control`, `select`, `settings-list`, `sheet`, `shimmer-text`, `side-panel`, `skeleton`, `stepper`, `switch`, `table`, `tabs`, `tag-input`, `textarea`, `timeline`, `toast`, `tooltip`, `well-card`

## 카드 분리 (2026-11-27)

`card` 하나가 맡던 일을 디자인 기준으로 나눴다. `card`는 정적 상자만 남기고, 나머지는 별도 컴포넌트로 옮기거나 지웠다.

- `card`: 정적 상자와 공용 부품(`CardHeader`, `CardIcon`, `CardHeading`, `CardEyebrow`, `CardTitle`, `CardDescription`, `CardTrailing`, `CardBody`, `CardFooter`, `CardMeta`, `CardSpacer`). `variant`는 surface, solid, subtle, soft, outline, ghost. dashed, well, `layout="fill"`, `density="shell"`은 뺐다.
- `link-card`(3차에서 지움): 예전 `CardLink`. 카드 전체가 링크이거나(`as="button"`이면 제자리 동작) 한 번의 동작이다. 헤더 끝에 `LinkCardArrow`가 온다.
- `add-card`(3차에서 지움): 예전 `variant="dashed"` + `CardLink as="button"`. 격자 끝에 두는 점선 만들기 타일이다.
- `well-card`: 예전 `variant="well"` + `CardPanel` + `density="shell"`. 바깥 껍데기와 안쪽 패널의 이중 베젤이다.
- `choice-group`: 예전 `CardChoice`는 `ChoiceGroup`의 카드 항목으로 합쳤다. 라디오와 체크박스 표시, 제목과 설명, 선택 상태가 모두 그 항목에 있다.
- `app-tile`: 새로 만들었다. Fresnel 플레이그라운드 홈의 플러그인 타일이다. 메뉴 단추는 타일 단추 밖의 형제라 따로 포커스를 받는다.
- `notice-card`(3차에서 `alert`로 대체): 새로 만들었다. Fresnel의 안전 모드 제안과 프로젝트 알림 카드다. 제목, 한 문장, 닫기, 동작 줄로 이뤄진다.
- 지운 것: `CardCover`와 오버레이 부품, 히어로 타일(`CardHeadline`, `CardVisual`), `CardOrb`. Fresnel 제품 화면이 쓰지 않는다.

## 검토 6차 (misc6)
- `card-stat`을 active에서 뺐다(소유자 결정). 숫자 하나는 `Card`나 `WellCard` 본문에 둔다. 호출부(카탈로그 짝과 레시피, 문서 사이트 첫 화면, 스펙, 색 언어 예외)는 옮기거나 지웠다. active 개수는 병합 때 다시 센다.
- `picker-trigger`: `indicator` prop을 지웠다. 왼쪽 `leading`과 오른쪽 `trailing`이 둘 다 아무 아이콘이나 받는 칸이고, 호출부가 `PickerTriggerChevron`(select, dropdown)을 직접 넣는다.
- `font-options` 축 줄 간격 4px에서 12px, `stack-row` 칸을 줄보다 한 단계 작게(줄 32는 24, 36은 28, 40은 32), `well-card` 머리글 위와 바닥글 아래 여백을 절반으로 줄이고 글을 가운데 맞춤.

## 뺀 컴포넌트 (2026-11-27 검토)

- `dot-orb`, `drawn-check`, `kind-glyph`는 컴포넌트가 아니라 아이콘이다. `packages/react/src/icons/`로 옮겼고 `@caustic/react/icons`에서 import한다(`DotOrb`, `ProgressOrb`, `DrawnCheck`, `KindGlyph`). 체크박스의 체크 그리기(`draw`)는 그대로 지원한다.
- `kind-tile`은 `IconButton`으로 대체했다. `IconButton`의 soft, subtle, solid 면이 kind-tile의 색(카테고리 면과 잉크)을 쓴다. 종류별 색(`inject` 등)은 아이콘 쪽 `KindGlyph`의 몫이다.
- `info-tip`은 `IconButton`(`size="xs"`, `Info` 아이콘)에 `Tooltip`을 씌우는 방식으로 대체했다.
- `confirm-dialog`는 제목, 설명, 하단 버튼을 갖춘 `Dialog`로 대체했다(`kind`와 `placement`는 3차 검토에서 없앴고, 가장자리 배치는 `sheet`가 맡는다).
- `form-layout`은 지웠다. 폼은 그때그때 `Field`를 `gap`으로 쌓아 만든다.
- 카테고리 색 표(`category.ts`)는 `packages/react/src/lib/category.ts`로 옮겼다.

## 2026-11-27 검토 2차 (컨트롤)

- 컴포넌트 id는 바뀌지 않는다. `textarea`는 폼용 일반 필드로 남기고, 보내기·첨부·도구 줄(`actions`, `submit`)과 `sunken` 면은 뺐다. 채팅 입력은 이미 있는 `composer`가 맡는다(합치지 않고 기존 `composer`를 그대로 쓴다).
- `switch`의 variant는 solid, subtle, outline 셋이다. `segmented-control`의 `track` prop은 없앴다.

## 숫자 입력 분리 (2026-11-27 검토 2차)

`number-field` 하나가 세 가지 모양과 두 가지 값 형식을 맡던 일을 종류별 컴포넌트로 나눴다. 계산 규칙(초안과 확정, 최소와 최대 제한, 화살표 걸음)은 `number-field/use-numeric-field.ts`와 `use-committed-value.ts` 한 벌을 함께 쓴다.

- `number-field`: 평범한 숫자 입력만 남겼다. 라벨을 끌어 값을 바꾸고(scrub), 앞뒤에 글자나 아이콘(`prefix`, `suffix`)을 둘 수 있다(검토 3차에서 `unit`과 `trailing`을 이 둘로 바꿨다). `appearance`와 `format` 축은 없앴다. 필드 족 면(variant, tone, size)을 따른다.
- `number-stepper`(새로 만듦): 예전 `appearance="stepper"`. 가운데 값 양옆에 − 와 + 단추가 있다. 기본 variant는 outline이다.
- `percent-field`(새로 만들었다가 검토 3차에서 지움): `number-field`에 `suffix="%"`를 주면 된다. `parsePercent`, `formatPercent`는 `number-stepper`(확대 조절)가 계속 쓴다.
- `hex-input`(검토 3차에서 지움): `input`에 `prefix="#"`를 주면 된다. 앞자리, 대소문자, 3·4·6·8자리 검사는 `hooks/use-hex-field.ts`(`useHexField`, `hexFieldClass`)가 맡는다.
- `zoom-control`은 지웠다. 확대 조절은 `number-stepper`에 `parsePercent`, `formatPercent`, `min`, `max`, `step`을 주고 `decrementLabel="Zoom out"`, `incrementLabel="Zoom in"`을 달아 만든다. FloatingBar 안에서는 `variant="ghost"`를 쓴다. 맞춤(Fit)과 미리 정한 배율 메뉴는 소비자가 단추와 `Menu`로 곁에 둔다.
- 단위 필드(`px`, `°`, `ms`)는 따로 만들지 않았다. `number-field`의 `suffix`로 충분하다.

## 검토 2차 (2026-11-27 검토 2차): progress 묶음

- `meter`는 `progress`로 합쳤다. `Progress`의 `kind="meter"`가 role `meter`와 `low`, `high`, `max` 기준에 따른 tone을 맡는다.
- `progress`는 값이 있는 막대와 링만 남겼다. 값을 모르는 진행(`indeterminate`)은 새 컴포넌트 `loading-indicator`로 나눴다(막대 `layout="bar"`, 링 `layout="ring"`). 서로 다른 동작은 다른 컴포넌트라는 원칙을 따른다.
- `status-dot`은 컴포넌트가 아니라 아이콘이다. `dot-orb`처럼 `packages/react/src/icons/`로 옮겼고 `@caustic/react/icons`에서 import한다(`StatusDot`, `toneMap`, `statusToneOf`). 이 줄의 `StatusDot`은 검토 3차(진행·목록)에서 지웠다(아래 참고). `toneMap`과 `statusToneOf`는 남는다.
- `stepper`는 `checklist`와 `variant`, `radius`, `shadow`, `bare`를 모두 지웠다. 디자인은 하나이고, 크기(xs, sm, md, lg)가 레일, 표시, 간격, 글자를 함께 바꾼다. 세로일 때 표시와 이름이 첫 줄에서 시작한다. 단계 사이 간격은 `stepGap`으로 정한다. 에이전트 계획 체크리스트를 맡던 `plan`은 검토 3차(진행·목록)에서 지웠다.

## 검토 3차 (카드)

- `link-card`는 지웠다. 카드 전체가 한 번의 동작이거나 링크인 자리는 `app-tile`이 맡는다(`asChild`로 `a`, 기본은 버튼). 아이콘 줄과 글 묶음 사이는 16, 제목과 설명 사이는 2로 했다.
- `app-tile`은 고정 표식(고정 핀, 상태 점)을 뺐다. 헤더 오른쪽 `trailing`과 설명 아래 `meta` 두 칸을 열어 두었고, 무엇을 넣을지는 호출하는 쪽이 정한다.
- `add-card`는 지웠다. 쓸 자리가 없다. 점선 만들기 타일이 필요하면 `Button`이나 `app-tile`로 만든다.
- `notice-card`는 `alert`로 대체했다. 굵은 첫 문장, 한 문장, 안내 단추, 동작과 닫기 단추를 `Alert`가 모두 가진다(`alert-notice` 예). 속성은 더하지 않았다. 아이콘 없는 모양과 동작 줄이 따로 한 줄을 차지하는 배치는 `Alert`에 없다.
- `card`는 `tone`과 `eyebrow`(`CardEyebrow`)를 지웠다. outline의 글꼴 차이(제목 크기, 설명 색, 굵기)는 없앴고, 바닥글 위 간격을 한 단계 키웠다. 가장자리 선을 덮던 곳(flush의 행, divided 바닥글의 선)은 1px 안쪽에서 멈추게 했다.
- `well-card`는 `tone`을 지우고 `variant`(surface, soft, outline)를 더했다. 안쪽 판과 바깥 껍데기 색은 서로 반대고, 크기마다 위아래와 좌우 여백이 같고 글 단계가 따로 있다.

## 검토 3차 (폼)

- `choice-tiles`를 `choice-group`에서 나눠 새 컴포넌트로 만들었다(`ChoiceTiles`, `ChoiceTilesItem`). 동작과 prop은 예전 `layout="tile"`과 같고, `columns` 기본값은 4다. `choice-group`의 `layout`은 `answer`(기본)와 `card` 둘이고 `check` prop은 타일 전용이라 `choice-tiles`로 갔다. `export-controls`와 `import-panel`은 `ChoiceTiles`를 쓴다. active 개수는 병합 때 main에서 다시 센다.
- `field`: `group`은 `multiControl`로 이름을 바꿨다(OTP 칸, 라디오처럼 컨트롤 여럿을 한 라벨로 묶을 때, `role="group"`). `required`와 `optional`은 `necessity: 'required' | 'optional'` 하나로 합쳤고, `optionalLabel`과 `optionalPlacement`는 `optional`일 때만 쓸 수 있다. 필수 별표는 variant와 tone에 상관없이 항상 danger 색이다. `size`는 라벨과 간격뿐 아니라 안쪽 컨트롤(Input, Textarea, Select, NumberField, NumberStepper, TagInput, OtpInput, DatePicker, Combobox)의 높이와 글자도 바꾼다. 컨트롤이 자기 `size`를 지정하면 그 값이 이긴다.
- `checkbox`: 눌러서 켜지는 동작은 이미 정상이었다. 문제는 문서 쪽이었다. 변형 표가 켜지지 않은 상자만 보여 주어 checked, mixed, tone, variant 차이를 볼 수 없었고, 상자를 라벨로 감싼 예시가 없었다. 픽스처에 `states`, `variants`, `sizes`, `labelled` 예시를 더했다.
- `combobox`: `sunken` variant, `tint`(`ComboboxTile`), `popupWidth`, 보통 `inline` prop을 없앴다. variant는 Input, Select와 같은 solid, subtle, soft, outline, ghost이고 같은 모양이다. 팝업 트리거는 Select 트리거와 같은 클래스로 그린다. 패널 너비는 항상 트리거(컨테이너) 너비다. 제자리 그리기는 prop이 아니라 내부 컨텍스트(`ComboboxInPlace`)이며 커맨드 팔레트와 문서 견본만 쓴다. `radius`는 트리거에도 적용된다. `shimmer`는 `ComboboxRow`의 prop이고, 놀이터 스위치가 연결되지 않았던 것을 픽스처에 연결했다.
- `kbd`: 글 뭉치는 `text-box: trim-both cap alphabetic`으로 대문자 높이에 맞추고, 아이콘 상자 높이는 `1lh`(글 줄 높이)로 맞췄다. `⌘`는 대체 글꼴이 1px 어긋나서 Command 아이콘으로 그린다. 아이콘 중심과 글 중심은 모든 크기에서 0.11px 안에서 맞는다.
- 문서 사이트 컴포넌트 쪽에 픽스처 `examples`를 그리는 "Examples" 구역을 더했다.

## 검토 3차 (진행·목록)

- `message`에 `variant`를 되살렸다. 값은 `solid`, `soft`, `outline`, `subtle` 넷이고 기본은 `soft`다. `subtle`은 soft 면에 `subtleEdgeClass`를 더한 공용 D8 모양이다. `tone`과 `author`는 그대로 없다.
- `timeline`에서 되돌리기 기능을 모두 지웠다. 루트의 `restore`, `restoreLabel`, `cancelLabel`, `restoreDisabled`, `note`, `onRestore`와 항목의 `confirmMessage`, `defaultConfirming`, 그리고 바닥글, 항목 되돌리기 단추, 확인 단계(`timeline-footer`, `timeline-note`, `timeline-action`, `timeline-confirm*`)를 없앴다. 항목의 `variant`도 지웠다. 루트 `variant`와 같은 값을 항목마다 다시 정하는 일이라 화면에 더하는 것이 없다. 행 모드에서 고른 행의 구슬과 체크는 제목 글자색을 따른다(solid는 둘 다 반전).
- `loading-indicator`의 링을 모든 크기에서 키웠다. 상자와 구슬이 xs 12에서 16, sm 14에서 20, md 20에서 24, lg 28(구슬은 20)에서 32가 됐다. 이를 위해 `DotOrb`에 24와 32를 더했다.
- `stepper`는 세로일 때 `stepGap` 값을 모두 키웠다(xs 4에서 8, sm 8에서 12, md 12에서 16, lg 16에서 24, xl 24에서 32). 값이 `none`이면 0이다. `auto`는 크기별로 8, 12, 16, 24에서 12, 16, 24, 32가 됐다. 가로는 그대로다.
- `plan`을 지웠다. 부르는 곳은 없었고, 카탈로그의 안내와 짝은 `stepper`와 `activity-tree`로 옮겼다.
- `status-dot`(`StatusDot`)을 지우고 `DotOrb`로 바꿨다. 쓰는 곳은 문서 사이트 foundation 페이지의 아이콘 항목 하나뿐이었고, `DotOrb` 항목이 같은 톤을 이미 보여 준다.

## 검토 3차 (오버레이)

- `popover`는 남겼다. `hover` 방식(`trigger`, `openDelay`, `closeDelay`)을 지웠다. 마우스를 올려 보는 안내는 `tooltip`이 맡는다. Dialog와는 겹치지 않는다. Popover는 앵커에 붙고 배경을 막지 않으며 눌러서 연다. Dialog는 가운데에 놓고 배경을 막는다. `calendar`, `image-fill`, `property-stack`이 `Popover`를 그대로 쓰고, `combobox`와 `date-picker`는 같은 Radix popover 위에 올라가 있어서 앵커 패널이 따로 필요하다. 그래서 `@radix-ui/react-hover-card` 의존도 함께 뺐다.
- `toast`는 `iconAlign`(`start` 기본, `center`)을 더했다. `start`는 제목 첫 줄에, `center`는 제목과 설명 전체 가운데에 아이콘을 맞춘다. 아이콘과 본문 사이 간격은 한 단계 넓혔다(6에서 8, lg는 8에서 10).
- `sheet`는 제목과 본문 사이를 줄였다. 머리글 아래 여백을 없애고 본문 위 여백을 4(padding lg는 6)로 했다. 가운데 Dialog는 바꾸지 않았다.
- `side-panel`은 `tone`과 `preset`(inspector, pane, wide)을 지웠다. 기본 너비는 352이고 `width`, `defaultWidth`로 정한다(범위 240에서 480). 접기 단추는 마우스를 올릴 때만 보이던 것을 항상 보이게 했다.
- `tabs`는 `tone`을 지웠다. 선택한 탭은 잉크 색 하나만 쓴다.

## 검토 3차 (숫자·입력)

- `number-field`: `reserved`와 `mixed`(`mixedLabel`)를 지웠다. 값이 여럿으로 갈리는 선택은 `value={null}`과 `placeholder`로, 다른 창이 쓰고 있는 값은 `readOnly`로 나타낸다(읽기 전용이면 키, 끌기, 입력 모두 이벤트가 없다). `unit`과 `trailing`은 `prefix`, `suffix`(글자나 아이콘) 둘로 바꿨다. 기본은 앞뒤 아무것도 없다. 합성 컴포넌트(position-size, corner-radius, stroke-editor 등)는 이 방식으로 옮겼다.
- `number-stepper`: `step`(− 와 + 한 번에 바뀌는 크기)을 문서와 예시에 드러냈다. 소수 걸음(0.1, 0.25)은 자리 수를 맞춰 더해서 부동소수 오차가 없고, 최소와 최대 제한은 그대로다. `reserved`와 `mixed`는 이번에 건드리지 않았다.
- `percent-field`는 지웠다. 쓰던 자리는 `number-field`에 `suffix="%"`를 준다. `number-stepper`의 확대 조절은 `parsePercent`, `formatPercent`를 그대로 쓴다(`number-stepper/percent-format.ts`).
- `hex-input`은 지웠다. `input`에 `prefix="#"`(또는 색 견본)를 주고, 검사는 `useHexField` 훅이 맡는다. color-picker, gradient-editor, paint-well, channel-slider를 옮겼다. 토큰에 묶인 단계 색은 읽기 전용 `input`(링크 아이콘 prefix)으로 보인다.
- `input`: `sunken` variant를 지웠다. 32px 인스펙터 칸은 `variant="soft" size="xs"`로 만든다(stroke-editor 점선 칸, layer-tree, theme-gallery 예시도 옮겼다).
- `select`: 고른 값이 트리거에 안 보이던 원인은 Radix 루트에 사용자의 `onValueChange`만 넘겨 Select의 상태가 갱신되지 않은 것이었다. 루트에 `value`와 `onValueChange={setVal}`을 넘기도록 고쳤다. 또 `PickerTrigger`의 outline 기본 가장자리가 soft, ghost에 새던 것을 `PickerTrigger`의 `variant="bare"`(자기 면과 가장자리 없음)로 막았다. 이제 soft는 가장자리가 없고, subtle은 soft 면에 옅은 가장자리다. `combobox` 트리거도 같다. soft는 Input과 같은 variant 묶음에 있어서 남겼다.

## 검토 4차 (삭제)

화면 단위의 앱 전용 편집기와 한 번 쓰는 화면은 디자인 시스템의 재사용 부품이 아니라서 지웠다(원칙 14). 17개 모두 reserve였고 active 57개는 그대로다. reserve는 69개에서 52개가 됐다. 폴더, 스펙, 카탈로그 항목, 기준 그림(`baselines/<id>`)을 지웠고 호출처는 아래처럼 옮겼다.

| 지운 컴포넌트 | 대체 | 옮긴 호출처 |
|---|---|---|
| `agent-cursor` | 없음 | `agent-work-area`만 썼고 함께 지웠다. 카탈로그 짝(`avatar`의 consider)과 `design-editor`, `canvas-review` 레시피에서 뺐다 |
| `agent-work-area` | 없음 | `canvas-selection`의 스펙 문구와 `canvas-selection`, `canvas-review` 레시피에서 뺐다. 에이전트 작업 표시는 Fresnel을 기준으로 새로 만든다 |
| `app-shell` | 앱이 직접 짠 grid나 flex와 `side-panel` | `side-panel`에서 `app-shell` 그룹에 걸려 있던 compact 배치 클래스(`group-data-[layout=compact]/app-shell`)와 스펙의 compact 문구를 지웠다. 카탈로그 짝 5곳(`side-panel`, `breadcrumb`, `command-palette`, `list-navigation`, `resize-handle`), 레시피 `design-editor`, 배치 이름 설명(`roles.ts`), 스킬 문서(`composition.md`의 "The app frame")를 고쳤다 |
| `canvas-artboard` | 일반 `div`(`bg-canvas-artboard shadow-artboard`) | `canvas-selection` 픽스처의 `overlay-set` 예시. 토큰 `canvas-artboard`는 `canvas-comment` 픽스처가 그대로 쓴다 |
| `contrast-insight` | 없음 | 카탈로그 짝(`badge`, `color-tile`, `policy-findings`, `reading-order`)과 레시피(`canvas-review`, `theme-editor`)에서 뺐다. 대비 한 줄은 `badge`가 맡는다 |
| `effect-editor` | `number-field` 격자(X, Y, Blur, Spread) | `property-stack` 픽스처의 `effect-section` 예시. 설명용으로 있던 `effects-stack-effects-stack-and-shadow` 예시는 지웠다 |
| `export-controls` | 없음 | 레시피 `design-to-code`, `theme-editor`와 `import-panel` 짝에서 뺐다. 내보내기 화면은 앱이 `choice-tiles`, `button`으로 만든다 |
| `expression-editor` | 없음 | `inspector-bindings`의 카탈로그 consider와 레시피 `theme-editor`에서 뺐다 |
| `foundation-toolbar` | `floating-bar`, `segmented-control` | `segmented-control`, `tooltip`, `separator`의 카탈로그 짝과 `floating-bar`의 consider에서 뺐다 |
| `motion-timeline` | 없음 | `easing-curve`의 카탈로그 짝과 consider에서 뺐다 |
| `node-graph` | 없음 | Fresnel 기준으로 다시 만든다. 호출처가 없었다 |
| `token-graph` | 없음 | `alias-chain`, `color-tile`의 카탈로그 짝과 consider, 레시피 `theme-editor`, `color-tile` 스펙 예시의 문서 위치(`color-tile#color-token-tiles`), 문서 사이트 `specimen-groups.ts`에서 뺐다 |
| `suggestions` | `button`(outline, sm, 아이콘) 줄 | `composer` 픽스처와 스펙 예시, 카탈로그 짝(`composer`, `message`, `chip`), 레시피 `agent-session` |
| `code-realization` | 없음 | `code-diff`의 카탈로그 짝과 레시피 `design-to-code`에서 뺐다 |
| `import-panel` | 없음 | `file-upload`의 카탈로그 consider와 레시피 `theme-editor`에서 뺐다 |
| `inspector-panel` | 일반 패널 `div`와 `section`, 또는 `side-panel` | `property-stack`(제목이 있는 묶음을 `section`으로 바꾸고 패딩, 간격, 아래 선은 `propertyStackVariants` 바닥 클래스로 옮겼다), `property-stack`과 `position-size` 픽스처(일반 `div` 틀), 카탈로그 짝 여러 곳(`side-panel`로 바꾸거나 뺐다), 레시피 `design-editor`, `theme-editor`, 스펙 8곳, 스킬 문서와 문서 사이트 `agents.tsx`의 예 |
| `image-fill` | 없음 | 쓰는 곳을 찾아봤다. 다른 컴포넌트가 import하는 곳이 없었다(스펙 문구가 `property-stack`, `stroke-editor`에서 이름을 언급한 것뿐). 그래서 지웠다 |

- 남기기로 한 `tool-call`, `composer`, `thinking`은 다른 트랙이 Fresnel을 기준으로 다시 만든다. 이 단계에서는 건드리지 않았다(`composer` 픽스처만 `suggestions` 제거에 맞춰 고쳤다).
- `gated.json`, `locks.json`의 이 17개 항목은 승인 규칙에 따라 고치지 않았다. 병합 때 main에서 정리한다.

## 검토 4차 (대화)

원칙 13: 채팅과 대화 컴포넌트는 Fresnel 제품 화면(`apps/desktop/src/views/composer.tsx`, `convo/thinking-block.tsx`, `convo/tool-line.tsx`, `call-chip.tsx`)을 그대로 따른다.

- `composer`: Fresnel 입력창으로 다시 만들었다. 디자인은 하나다(`tone`, `variant`, `radius`, `shadow`, `size`, `rows`, `modes`, `usage`, `modelLabel`, `locked`를 지웠다). 위에 칩 줄(`context`)과 알림 띠(`notice`), 아래 상자는 raised 면, 모서리 20, 그림자 3이다. 글은 48에서 시작해 240까지 자라고, 꼬리 줄 하나에 `+`(첨부)와 `actions`가 앞에, `controls`와 멈춤과 보내기가 뒤에 선다. 멈춤은 보내기 왼쪽의 따로 선 단추다(`running`, `stopping`). 꼬리 줄 칩은 새로 내보낸 `ComposerChip`이다.
- `thinking`: Fresnel 생각 블록으로 다시 만들었다. 카드와 면 없이 28px 줄(꺾쇠, 글, 접힌 때 첫 줄 미리보기), 펼치면 2px 레일 아래 tertiary 본문(최대 240). `status="thinking"`이면 꺾쇠 자리에 구슬이 돌고 글이 반짝인다. `tone`, `variant`, `radius`, `shadow`, `size`를 지웠다.
- `tool-call`: Fresnel 도구 줄로 바꿨다. 카드, 진행 막대, 크기 축이 없고, 아이콘 14, 동사, 대상(경로 칩, 명령, 글), 메타, 상태(`running`, `waiting`, `done`, `failed`, `blocked`) 한 줄이다. 결과가 있으면 줄 전체가 펼침 단추다. 결과 상자는 `ToolCallOutput`이다. Fresnel 실행 중 칩 아래 변의 beam 빛은 Caustic에 효과가 없어(D7) 글 반짝임으로 대신한다.
- 다른 점만 적고 고치지 않았다: `message`(Fresnel은 에이전트 답을 말풍선 없이 본문으로, 사용자 말만 오른쪽 말풍선으로 둔다), `agent-request`, `activity-tree`(Fresnel은 묶음 머리 아래 도구 줄), `shimmer-text`.

## 검토 4차 (편집기)

- `alias-chain`: 화살표를 Fresnel이 쓰는 Solar `ArrowRight` 아이콘(tertiary)으로 바꿨고, 이름 칸은 `Badge`의 mono 칩을 그대로 쓴다. 마지막 칩은 같은 칩에 medium 굵기와 border.strong 테두리만 더한다. `tone`, `variant`, `radius`, `shadow`를 지웠다. 화살표와 칩 사이는 `gap`(auto 6, none, xs, sm, md, lg, xl)으로 정한다. 화살표는 자기가 이어 주는 칩 앞에 놓여서 줄이 바뀌어도 줄 끝에 화살표가 남지 않는다.
- `file-upload`: `tone`, `variant`, `radius`, `shadow`, `size`를 지웠다. 놓는 자리는 ghost 모양 하나(배경 없음, 점선 테두리는 border.default, 호버와 끌어 놓기에서 border.strong과 배경)다. 파일 줄의 상태(`uploading`, `done`, `warning`, `error`)는 줄마다 `FileUploadItem.status`로 받는다. 놓는 자리와 목록 사이는 `gap`으로 정한다. 경고와 오류 줄 테두리를 다른 줄과 같은 안쪽 1px로 맞췄다.
- `font-options`: 맨 아래 줄(`+ Tag` 추가 칩)과 `onAddFeature`를 지우고, 기능 토글 줄을 견본과 축 사이로 옮겼다. `tone`, `variant`, `shadow`, `size`를 지웠고 `radius`는 견본 무대만 정한다. 무대는 테두리 있는 표면 카드로 바꿨다. 켜진 토글의 태그(`liga`)가 잉크 위에 잉크색으로 칠해져 안 보이던 것을 고쳤다. 기능 토글 줄(`features`, `defaultFeatures`, 값의 `features`)을 지웠다. 필요한 쪽이 `Switch`를 직접 조합한다.
- `otp-input`: `tone`, `shadow`를 지웠다. 칸을 채우면 짧게 튀어 오르고(240ms), 다음 칸 캐럿은 별도 막대가 부드럽게 깜빡이며, 잘못된 코드는 칸마다 시차를 둔 흔들림(360ms)이 한 번 돈다. 시스템이나 `data-motion="reduce"`의 움직임 줄이기를 지킨다. 잘못됨(`invalid`)은 variant의 바탕을 그대로 두고 테두리만 danger로 바꾼다(outline과 soft는 1px, solid는 1.5px, ghost는 아래 2px). 채운 칸은 잉크를 유지한 채 danger 테두리가 얹힌다. 기본 모서리는 md다.
- `property-stack`: 칠 줄의 왼쪽 아이콘이 줄 가운데에서 2px 아래로 어긋나던 원인은 불투명도 칸(NumberField md 40px)이 줄(36px)보다 커서 격자 줄이 늘어난 것이었다. 칸 크기를 줄 크기에 맞춰 한 단계씩 낮췄다(줄 32, 32, 36, 40에 칸 32, 32, 36, 40). `row-sizes` 예시를 더했다.

## 검토 4차 (수정)
- `well-card`: 모서리가 이상해 보인 원인은 docs 틀(`frame`)이 사각형 `bg-surface`를 껍데기 뒤에 깔아 둥근 모서리 밖이 흰 네모로 보인 것이다. 틀의 배경을 지웠다. `variant="surface"`일 때 안쪽 패널의 테두리(`shadow-edge`)를 없앴다. soft와 outline은 패널 테두리를 유지한다.
- `app-tile`: `menu`, `menuLabel`, `menuOpen`, `onMenuOpenChange`와 우클릭 메뉴 연결을 모두 지웠다. 메뉴 열림은 Menu가 관리한다. `trailing`을 면(face) 밖 오른쪽 위로 옮겼고, 호출부가 `trailing={<Menu …/>}`로 Menu를 넣는다.
- `checkbox`: 체크가 그려지지 않는 것처럼 보이던 `drawn-check`(클립 방식, 거의 150ms에 끝나는 급한 곡선)를 `stroke-dashoffset`(1에서 0, 280ms) 방식으로 바꿨다. `kbd`는 글자 크기와 아이콘 크기를 맞췄다(11/12/13/15px). `lg`는 글자를 `prose`(15)로 올렸다.
- `choice-tiles`: `tone`을 모든 곳에서 지웠다. 제목은 굵게(semibold, text), 부제는 한 단계 작게(text-tertiary), 둘 사이 간격은 3px(lg는 4px)이다. 글자는 크기마다 한 단계씩 올렸다(제목/부제 xs 12/11, sm 13/11, md 15/12, lg 17/13).
- `number-field`: 가로 안쪽 여백을 Input과 같게 했다(xs 10, sm 10, md 12, lg 14 + 값 칸 2px).
- `sheet`: `placement="bottom"`의 손잡이 위쪽 여백을 줄였다(손잡이 8에서 6, 높이 5에서 4, 머리글 위 여백 14에서 8). 가운데 Dialog는 그대로다.

## 검토 4차 (prop 정리)

컴포넌트를 더하거나 빼지 않고 prop만 정리했다. 구성 요소의 성격에 맞지 않는 축은 지웠고, 행 단위 상태와 컨테이너 단위 설정을 나눴다.

- `auto-layout`: `tone`을 지웠다. `commitMode`는 남겼다. `live`는 값이 바뀔 때마다 `onValueChange`를 부르고, `release`는 끌기와 스크럽 동안 `onPreviewChange`만 부르며 손을 뗄 때 한 번만 커밋한다. 캔버스처럼 한 번에 한 번만 적용해야 하는 호스트가 쓰는 실제 동작이다. 트랙 목록 아래의 열 추가 단추는 `GridTracks`의 `footer` 자리에 둔 `Button`이다. `variant`, `radius`, `shadow`를 지웠다(면이 없는 블록 하나만 남는다).
- `avatar`: `radius`를 `full`, `md`, `none` 세 가지로 줄였다.
- `breadcrumb`: `shadow`와 `tone`을 지웠다. `variant`가 현재 쪽만이 아니라 줄 전체(nav)의 면을 정한다. 기본은 `ghost`이고, `solid`는 면, 테두리, 작은 그림자를 가진 띄운 막대다. 그림자는 이 변형의 일부이고 prop이 아니다.
- `button-group`: `tone`, `density`, `shadow`를 지웠다. 트랙 안쪽 여백은 2px로 고정했다.
- `frame-label`: `padding` prop(`none`, `xs`, `sm`, `md`, `lg`)을 더했다.
- `pagination`: `tone`, `shadow`를 지웠다. `compact` 형태를 지웠다.
- `policy-findings`: 패널 면이 없는 `ghost`만 남기고 `variant`, `radius`, `shadow`, `tone`을 지웠다. 심각도(`severity`)는 행(`PolicyFindingsItem`) prop이다. 요약(`PolicyFindingsSummary`)과 목록(`PolicyFindingsList`)을 따로 쓸 수 있게 나눴다(모양은 그대로).
- `position-size`: 꾸밈 prop(`tone`, `variant`, `radius`, `shadow`, `size`)을 모두 지우고 기본 디자인 하나만 둔다.
- `resize-handle`: 배치와 동작 prop만 남기고 `tone`, `variant`, `radius`, `shadow`, `size`를 지웠다. 선은 호버에서 테두리색, 포커스와 끌기에서 잉크색 하나다.
- `separator`: 항상 컨테이너 크기만큼 늘어난다(가로선은 전체 너비, 세로선은 줄 높이). `spacing` prop(`none`, `xs`, `sm`, `md`, `lg`, `xl`)으로 선 양옆 여백을 정한다. `tone`, `radius`, `shadow`를 지웠고 `variant`는 선 세기(`solid`, `soft`, `outline`)만 남겼다.
- `stack-row`: `mono`를 지웠다. 글꼴은 상위에서 상속한다. `property-stack` 항목의 `mono`도 같이 지웠다.
- `picker-trigger`: `tone`을 지웠다. 끝 쪽에 일수 같은 보조 글을 두는 `trailing` 자리를 더했다. 합치는 문제는 아래에 적는다.
- `grid-tracks`: 내장 열 추가 단추를 지우고 `footer` 자리를 더했다. 호출하는 쪽이 `Button`을 놓는다. `variant`, `tone`, `shadow`, `radius`를 지웠다. 번호 글자는 mono 대신 상속 글꼴을 쓴다.
- `inspector-bindings`: 행의 좌우 여백을 줄였다. 토큰 글자는 mono 대신 상속 글꼴을 쓴다. 행 머리(속성 이름)와 아래 줄(컨텍스트) 글자를 12px로 키웠다.
- `layer-tree`: `tone`, `shadow`를 지웠다. 컨테이너 prop은 `size`, `variant`(안으로 놓기 표시), `radius`(행 모양), `indent`(새로 더함, 깊이 간격), 라벨, 선택과 펼침, 이동·표시·잠금 처리기다. 행 prop은 `itemId`, `depth`, `label`, `icon`, `expandable`, `open`, `selected`, `secondary`, `invisible`, `locked`, `component`, `agent`, `tag`, `caption`, `end`, `drop`이다.
- `date-picker`: 가운데 점을 쓰지 않는다. 일수는 `picker-trigger`의 `trailing` 자리로 오른쪽 끝, 셰브론 왼쪽에 둔다. `tone`을 지웠고 달력 패널의 `shadow`를 더했다.
- `reading-order`: `tone`을 지웠다. 끌 때 놓일 자리에 항목이 반투명하게 미리 보이고(목록이 포인터를 따라 바로 다시 정렬된다), 아래 테두리 강조선은 없앴다. 경고(`warning`)는 행(`ReadingOrderItem`) prop이다.

### picker-trigger를 합칠 수 있는지

`Select`와 `Combobox`는 `picker-trigger`에 `variant="bare"`를 주고, 면과 테두리는 자기 쪽의 `selectTriggerVariants`가 입힌다. 그래서 필드 면 스타일이 두 군데(`picker-trigger.variants.ts`, `select.variants.ts`)에 있다. `auto-layout`, `text-properties`, `constraints-control`, `date-picker`는 `picker-trigger`의 면(`soft`, `outline`)을 직접 쓴다. 지금 기준의 권고는 합치지 않고, 면을 한쪽에 모으는 것이다. `picker-trigger`는 값, 자리표시, 앞뒤 자리, 지표(chevron)를 가진 공용 뼈대로 남기고, `Select`와 `Combobox`가 `bare` 대신 `outline`, `soft`, `subtle` 같은 `variant`를 그대로 넘기게 한다. `Select`는 필드 컨텍스트, 포커스, 열림 상태 규칙이 `selectTriggerVariants`에 이미 있어 옮기는 일이 작지 않으므로 이번에는 하지 않았다.

## 검토 4차 (색·값)

컴포넌트 id는 바뀌지 않는다. 지금까지 지우거나 더한 컴포넌트가 없다. 기록은 2026-11-28이다.

- `slider`: 얇은 막대에 흰 엄지를 두었다. 마우스를 올리면 엄지가 10% 커지고, 누르거나 끌면 25% 커지며 위에 값 말풍선이 떠오른다. 키보드로 초점이 가도 말풍선이 보인다. 움직임은 스프링 곡선이고 `prefers-reduced-motion`에서는 전환을 끈다.
- `channel-slider`: 새 슬라이더 엄지와 움직임을 그대로 쓴다(그라디언트 트랙에 현재 색 엄지). 값 입력은 xs 필드로 줄였고 `tone`, `radius`, `shadow`를 지웠다.
- `color-tile`: 색이 타일 전체 배경이고 이름, 값, 대비 검사가 그 위에 세리프 글꼴로 얹힌다. 글자색은 배경색에서 밝은색과 어두운색 중 대비가 큰 쪽을 자동으로 고른다. `tone`, `variant`, `shadow`, "Aa" 견본, 박스형 하단을 지웠다. 세리프 글꼴 토큰 `font.serif`를 더했다.
- `color-well`: `appearance`, `split`, `solidColor`를 지웠다. 체커 판은 항상 색 밑에 깔려 투명한 색이 보인다. 선택 상태는 체크 배지를 없애고 스워치에서 2px 띄운 2px 잉크 외곽선으로 바꿨다. 단추일 때 `aria-pressed`를 낸다.
- `paint-well`: 행 높이를 Input 높이(32 · 36 · 40 · 44)에 맞췄다. 왼쪽 스워치는 16 · 20 · 20 · 24px이다. hex와 알파 입력은 같은 글꼴, 같은 글자 단계(xs 12px, sm·md 13px, lg 15px)를 쓰고 `outline` 면으로 맞췄다. `hexFieldClass`는 모노 글꼴을 버리고 `uppercase tabular-nums`가 되었다.
- `gradient-editor`: `variant`는 이제 안쪽 필드(각도, 정지점 위치와 색, 시작·끝)의 면이다. NumberField와 Input이 같은 면과 xs 크기를 쓴다. 선택된 정지점 행은 반전하지 않고 잉크 고리를 두른다. `tone`, `radius`, `shadow`를 지웠다.
- `number-field`: 면을 Input 기준으로 맞췄다(soft와 subtle은 surface-muted, outline은 surface, solid는 surface-raised).
- `change-detail`: 종류 태그와 바뀐 값에 상태 가장자리(edge)와 굵은 글씨를 더해 진하게 했다. 태그는 너비 40px로 고정해 경로가 한 줄에서 시작한다. `tone`, `shadow`를 지웠다.
- `theme-gallery`: 선택된 카드는 2px 잉크 외곽선(2px 띄움)과 미리보기 모서리의 체크 배지로 보인다. 간격을 4의 배수로 맞췄고 `tone`을 지웠다.
- `corner-radius`: `tone`, `variant`, `radius`, `shadow`를 지우고 `smoothing`(끄면 부드러움 필드를 숨김)과 `unit`(기본 px)을 더했다. 전체와 모서리별 전환은 연결·해제 아이콘 토글이다. 필드는 xs이다.
- `easing-curve`: 곡선 그래프와 맨 아래 지속 시간 입력만 남겼다. 프리셋, 미리보기 무대, CSS 글, `progress`, `autoplay`, `tone`, `variant`, `radius`, `shadow`를 지웠다.
- `property-stack`: 항목의 `split`, `checker`를 지웠다(`color-well`이 체커를 늘 깐다).

## reserve (52개)

지금 Fresnel 제품 화면이 쓰지 않는 컴포넌트다. 지우지 않고 남긴다.

- 스펙에 묶음 표시를 달고, 문서 사이트와 카탈로그(`catalog.json`, `llms.txt`)에서 따로 묶는다. 에이전트 맥락의 기본 목록에서 뺀다.
- 2단계 클래스 이름 변환은 기계적으로 함께 받는다. G4(기준 그림)는 건너뛴다.
- Fresnel이 쓰기 시작하면 active로 옮기고, 그때 2.0 토큰으로 다시 만들고 기준 그림을 승인한다.

`alias-chain`, `alignment-pad`, `angle-dial`, `auto-layout`, `avatar`, `breadcrumb`, `button-group`, `calendar`, `canvas-comment`, `canvas-guide`, `canvas-ruler`, `canvas-selection`, `change-detail`, `channel-slider`, `color-picker`, `color-tile`, `color-well`, `command-palette`, `composer`, `constraints-control`, `corner-radius`, `date-picker`, `easing-curve`, `file-upload`, `font-options`, `frame-label`, `gradient-editor`, `grid-tracks`, `inspector-bindings`, `layer-tree`, `otp-input`, `pagination`, `paint-well`, `picker-trigger`, `policy-findings`, `position-size`, `property-stack`, `reading-order`, `resize-handle`, `separator`, `slider`, `stack-row`, `stroke-editor`, `system-row`, `text-properties`, `theme-gallery`, `thinking`, `toggle-group`, `token-diff`, `tool-call`

이 가운데 다음 8개는 Fresnel 목업에서만 쓴다. 목업을 제품 화면으로 옮길 때 active 후보가 된다.

`composer`, `date-picker`, `file-upload`, `layer-tree`, `resize-handle`, `theme-gallery`, `thinking`, `tool-call`

## 에이전트 색을 쓰는 Fresnel 자리

FOUNDATION 2.0은 `agent` 상태 색과 `shadow-glow-agent`를 없앤다. Fresnel 소스를 교체할 때 아래 자리를 다른 표현으로 바꿔야 한다(2026-11-25 기준, 시험 파일 제외).

| 파일 | 쓰는 토큰 |
|---|---|
| `apps/desktop/src/chroma.css` | `--cs-color-agent-*` 정의와 별칭(text, graphic, on, solid, solid-hover, glow, stop-1~3) |
| `apps/desktop/src/views/approval-card/approval-card.tsx` | `bg-agent-tint`, `text-agent-text` |
| `apps/desktop/src/views/call-chip.css` | `--cs-color-agent-tint` |
| `apps/desktop/src/views/convo/cards.tsx` | `text-agent-text` |
| `apps/desktop/src/views/pages/settings/settings-text.ts` | `bg-agent-soft`, `text-agent-text` |
| `apps/desktop/src/views/pages/shared/stacked-bar.tsx` | `bg-agent-solid` |

Caustic 컴포넌트 안의 `agent` 톤은 3단계에서 컴포넌트를 다시 만들 때 함께 걷어 낸다.
