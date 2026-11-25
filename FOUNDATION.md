# Caustic 기반 2.0 (초안)

Caustic은 데스크톱 에이전트 런타임 Fresnel의 디자인 시스템이다. 2.0은 1.0 기반을 대신한다. 1.0은 유리 재질과 살아 있는 강조 색상을 쓰는 디자인 스튜디오를 전제로 했다. 2.0은 Fresnel이 실제로 그리는 화면에서 출발해 더 작은 체계를 만든다.

**상태.** 이 문서는 브랜치 `fresnel-ds`의 정책이다. 1단계에서 색과 그림자를 2.0 값으로 바꿨다(`tokens.mjs`의 `primitives`, `semantic`, `legacy`, `elevation`). 1.0 색 이름 198개는 2.0 토큰을 가리키는 별칭으로 남고, 5단계에서 지운다. 2단계에서 간격, 모서리, 글 스타일을 2.0 척도로 바꾸고 컴포넌트와 문서의 클래스 이름을 한꺼번에 옮겼다. Tailwind `--spacing`은 1px이므로 숫자 유틸리티는 곧 px 값이다. 컴포넌트 속성 값(`radius="2xl"` 같은 이름)과 컨트롤·입력 높이 척도는 3단계에서 컴포넌트를 다시 만들 때 바꾼다. 계획과 결정, 옛 이름과 새 이름의 대응은 Fresnel 저장소의 `docs/review/design-system/`에 있다(`base.md`, `caustic-plan.md`, `base-mapping.md`, `shared-components.md`).

**1.0 색은 남기지 않는다.** 1.0의 색은 모두 Fresnel 기준 색으로 바뀐다. Lagoon 강조색과 에이전트 색 스펙트럼도 없앤다.

## 파일

| 경로 | 역할 |
|---|---|
| `packages/tokens/src/tokens.mjs` | 유일한 원본. 원시 값, 의미 테마, 척도, 대비 규칙을 담는다 |
| `packages/tokens/src/base.css` | 손으로 쓰는 기본 층. 초기화, 글 스타일, squircle 모서리를 담는다 |
| `packages/tokens/src/build.mjs` | 대비를 검사한 뒤 `dist/`를 쓴다 |
| `packages/tokens/dist/` | 생성물. CSS 변수, Tailwind 테마, JSON, 대비 보고서, G2 허용 목록 |

`dist/`는 손으로 고치지 않는다.

## 층

1. **원시(primitive).** 테마와 상관없는 값이다. 색 단계는 50과 100 단위로 부르고, 밝은 쪽이 작은 번호다(`--cs-gray-600`, `--cs-green-300`). 컴포넌트는 원시 값을 읽지 않는다.
2. **의미(semantic).** 역할 이름이다. 테마마다 의미 토큰 하나가 원시 값 하나를 가리킨다. 컴포넌트는 이 층만 읽는다.

컴포넌트 토큰 층은 두지 않는다. 한 컴포넌트에만 쓰는 값(스위치 손잡이, 세그먼트 안쪽 여백)은 그 컴포넌트 안에 둔다.

이름 규칙:
- 모든 변수는 `--cs-<분류>-<이름>`이다. 접두사는 `--cs-`를 그대로 쓴다(결정 D2).
- 값 하나에는 이름 하나를 붙인다. 예외는 둘이다. `border-*`와 `fill-*`는 같은 5, 8, 12% 알파를 다른 역할로 쓴다. `focus-ring`은 글 잉크를 쓴다.

## 색

### 원시 값

**회색 12단계.** OKLCH 명도이고 채도는 0이다.

| 단계 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 750 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L | .995 | .975 | .945 | .72 | .64 | .52 | .46 | .29 | .225 | .18 | .13 | .09 |

200과 300 사이, 600과 700 사이가 크게 벌어진 것은 일부러다. 그 명도를 쓰는 역할이 없다. 역할이 생길 때만 단계를 더한다.

**알파.** `black-a*`와 `white-a*`를 5, 8, 12, 24, 50%로 둔다. 선, 상태 층, 가림막을 그린다. 검정 알파는 글 잉크(L .13)를 쓰고, `black-a50`만 순수 검정이다.

**색상.** 단계 번호는 모든 색상에서 같은 역할을 맡는다.

| 단계 | 역할 |
|---|---|
| 50 | 라이트 테마의 옅은 바탕(wash) |
| 100 | 면(face), 라이트 테마의 테두리(edge) |
| 200 | 어두운 바탕 위의 글 |
| 300 | 표지(점, 아이콘, 차트) |
| 400 | 흰 글을 얹는 채움, 라이트 테마의 상태 표지 |
| 500 | 밝은 바탕 위의 글 |
| 600 | 다크 테마의 테두리 |
| 700 | 면 위의 잉크 |
| 800 | 다크 테마의 옅은 바탕 |

상태 색상은 아홉 단계를 모두 가진다: green 150°, yellow 88°, coral 33°, blue 235°. 분류에만 쓰는 색상은 필요한 단계만 가진다: purple 288°, cobalt 260°, teal 210°, orange 58°, pink 345°.

### 의미 토큰

| 묶음 | 토큰 |
|---|---|
| 바탕과 면 (7) | `bg`, `bg-sunken`, `surface`, `surface-raised`, `surface-muted`, `surface-inverse`, `scrim` |
| 글 (5) | `text`, `text-secondary`, `text-tertiary`, `text-disabled`, `text-inverse` |
| 선과 상태 층 (7) | `border-subtle`, `border`, `border-strong`, `fill-hover`, `fill-pressed`, `fill-selected`, `focus-ring` |
| 상태 4 × 6 (24) | `success`, `warning`, `danger`, `info` × (표지, `-text`, `-wash`, `-edge`, `-solid`, `-on`) |
| 분류 9 × 3 (27) | `category-<색상>`(표지), `-face`, `-ink` |
| 문법 강조 (7) | `syntax-keyword`, `-string`, `-property`, `-number`, `-function`, `-type`, `-comment` |

- 면의 깊이는 넷이다: `bg-sunken` < `bg` < `surface` ≤ `surface-raised`. 채움은 둘이다: 옅은 `surface-muted`, 진한 `surface-inverse`.
- 상태 표지는 라이트 테마에서 400단계, 다크 테마에서 300단계를 쓴다.
- 분류 색은 점, 타일, 칩을 그린다. 분류 점 옆의 이름은 분류 색이 아니라 `text`로 쓴다.
- 에이전트를 나타내는 색 묶음은 두지 않는다. 에이전트는 아래 "에이전트 효과"의 빛줄기로만 나타낸다.

1.0에서 빠지는 것: `material-*`와 `*-translucent`(반투명 면이 없다), 면마다 둔 `--on-*` 변형 49개(상태 층이 대신한다), `accent-*`·`ink-*`·`selection-*`(강조는 잉크다), Lagoon 강조색, 에이전트 색 스펙트럼, `identity-*`와 `chart-*`(분류 9색이 대신한다), 캔버스와 미디어 묶음(Fresnel에는 디자인 캔버스가 없다). `diff-*`는 success와 danger의 글·바탕 토큰으로 옮긴다.

## 대비

대비는 꼭 지킬 짝만 빌드에서 막고, 나머지는 보고서로 알린다.

| 짝 | 기준 | 처리 |
|---|---|---|
| `text`, `text-secondary`를 `bg`, `surface` 위에 | 4.5 : 1 | 빌드 실패 |
| `-solid` 채움 위의 `-on` 글 | 4.5 : 1 | 빌드 실패 |
| `text-tertiary`, 상태 `-text`, 분류 `-ink` | 4.5 : 1 권장 | 보고서 경고 |
| 상태·분류 표지 | 3 : 1 권장 | 보고서 경고 |
| 문법 강조 색 | 4.5 : 1 권장 | 보고서 경고 |
| `text-disabled` | 기준 없음 | 재지 않는다 |

- 알파 토큰은 실제 바탕 위에 겹친 뒤에 잰다.
- 1단계에서 이 표를 `contrastRules`로 옮긴다. 경고는 빌드를 멈추지 않는다.

## 글자

**글꼴.** 사람이 읽는 글은 모두 산세리프 하나로 쓴다. Geist가 먼저이고, 한글은 SUIT Variable이 받는다(`@caustic/tokens/fonts.css`에서 직접 싣는다). 코드와 기계 값은 Geist Mono로 쓴다. 1.0의 세리프 에이전트 목소리(Newsreader)는 없앤다. 에이전트 답은 `prose`로 산세리프에서 쓴다.

**스타일.** 두 묶음, 열한 개다. 굵기는 400, 500, 600 세 가지다.

| 묶음 | 스타일 | 크기 / 줄 높이 | 굵기 | 쓰는 곳 |
|---|---|---|---|---|
| 일반 | `caption` | 11 / 16 | 400 | 메타, 배지, 단축키 |
| 일반 | `small` | 12 / 18 | 400 | 보조 라벨, 행의 둘째 줄, 각주 |
| 일반 | `body` | 13 / 18 | 400 | 기본 화면 글 |
| 일반 | `prose` | 15 / 24 | 400 | 읽는 글: 에이전트 답, 문서 |
| 일반 | `title-sm` | 15 / 22 | 600 | 구역, 카드, 대화상자 제목 |
| 일반 | `title` | 17 / 24 | 600 | 화면 안의 큰 제목 |
| 일반 | `title-lg` | 21 / 28 | 600 | 화면 제목 |
| 일반 | `stat` | 27 / 32 | 600 | 지표 숫자 |
| 일반 | `display` | 35 / 40 | 600 | 첫 실행, 표지 화면 |
| 코드 | `code-sm` | 11 / 16 | 400 | 글 속 경로, 해시 |
| 코드 | `code` | 13 / 20 | 400 | 코드 블록, 명령 줄, 비교 |

- 크기는 홀수이고 서로 2px 이상 떨어진다: 11, 13, 15, 17, 21, 27, 35. 짝수 크기는 `small`(12) 하나뿐이다. 줄 높이는 모두 짝수다.
- 굵기만 다르던 스타일은 하나로 합쳤다. 굵기는 `font-medium`, `font-semibold`로 준다.
- 기능을 하는 글은 11px보다 작게 쓰지 않는다.

**한글.** `word-break: keep-all`을 유지한다. 한글 자간은 스타일마다 따로 두지 않고 묶음마다 한 값(일반 −0.01em)을 쓴다. SUIT를 18px 이상에서 600으로 쓰면 700으로 그리는 규칙은 그대로 둔다.

## 간격, 선, 모서리, 크기

**간격.** 이름이 곧 px 값이다(`p-12`는 12px). 0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 80, 96을 둔다. 16까지는 2px씩, 48까지는 4px씩, 그 위는 8px 이상씩 커진다. 목록에 없는 값은 클래스가 없으므로 어긋난 값이 바로 드러난다.

**의미 간격.**

| 이름 | 값 | 쓰는 곳 |
|---|---|---|
| `gap-xs` | 4 | 아이콘과 글 |
| `gap-sm` | 8 | 한 줄 안의 항목 |
| `gap-md` | 12 | 카드 안의 묶음 |
| `gap-lg` | 16 | 카드와 블록 |
| `gap-xl` | 24 | 구역 |
| `gap-2xl` | 32 | 화면의 큰 영역 |
| `pad-control-x` / `-y` | 8 / 4 | 단추, 입력란 |
| `pad-card` | 12 | 카드, 행 묶음 |
| `pad-panel` | 16 | 패널, 대화상자 |
| `pad-page` | 24 | 설정 같은 화면 |

**선 굵기.** 0.5, 1, 1.5, 2px는 선 굵기로만 쓴다(머리카락 선, 안쪽 선, 아이콘 획). 간격으로 쓰지 않는다. 아이콘 획은 1이다.

**모서리.** `radius-xs` 4, `radius-sm` 8, `radius-md` 14, `radius-lg` 20, `radius-xl` 24, `radius-full`. 카드는 `radius-md`를 쓴다.

**Squircle(결정 D3).** 모서리 부드러움(corner smoothing)은 핵심 시각 원칙이다.
- 둥근 요소는 모두 모서리 토큰과 `corner-shape: squircle`로 그린다. 임의 반경은 없고 G2가 막는다.
- 토큰은 정수로 적고, 그릴 때 `--cs-corner-scale`을 곱한다. `corner-shape`가 있는 곳(Chromium 139 이상, Electron)은 1.2배다. 없는 곳은 0.684배다. 0.684는 squircle에 가장 가까운 원호이고, 그림자와 머리카락 선, 포커스 링이 그대로 맞는다.
- 기준 그림은 Chromium에서 찍으므로 squircle 모양이 기준이다.
- 동심 모서리 규칙은 그대로다. 작은 반경 안에 더 큰 반경을 넣지 않는다.

**크기.**
- 아이콘: 12, 14, 16, 20.
- 컨트롤: `control-xs` 20(칩), `-sm` 24, `-md` 28, `-lg` 32, `-xl` 40.
- 목록 행: `row-sm` 28, `row-md` 32, `row-lg` 36, `row-xl` 40. 표의 행은 `row-md`다.
- 설정 행: 높이 44, 좌우 여백 16, 구역 사이 40.

## 깊이

**면은 불투명하고, 깊이 표시는 하나다.** 반투명 면과 `backdrop-filter`는 쓰지 않는다. 놓여 있는 요소는 `shadow-edge`를, 떠 있는 요소는 높이 그림자 하나를 쓴다. 둘을 함께 쓰지 않는다.

| 그림자 | 쓰는 곳 |
|---|---|
| `shadow-edge` | 테두리 대신 1px 안쪽 선(카드) |
| `shadow-edge-strong` | 강조한 안쪽 선 |
| `shadow-outline` | 1px 바깥 선(선택) |
| `shadow-divider` | 머리 띠 아래 선 |
| `shadow-focus` | 키보드 포커스 |
| `shadow-sm` | 조금 띄워야 하는 카드 |
| `shadow-md` | 메뉴, 팝오버, 떠 있는 막대 |
| `shadow-lg` | 대화상자, 시트 |

테마마다 값이 다르고, 상대 색 문법 없이 `oklch(0 0 0 / a)`로 적는다. 1.0의 `shadow-glow-agent`는 없앤다.

## 상태

hover, pressed, selected는 아래 면 위에 겹치는 반투명 층(`fill-hover`, `fill-pressed`, `fill-selected`)이다. 면마다 변형을 두지 않고, `*-hover` 색 토큰도 두지 않는다. 채운 단추의 hover도 `fill-hover`를 겹친다.

## 에이전트 효과

에이전트를 나타내는 효과는 Fresnel 대화 입력창의 빛줄기(glow beam) 하나뿐이다. 다른 곳에서는 색, 그림자, 빛, 움직임으로 에이전트를 나타내지 않는다.

- **모양.** 입력창 아래 변의 곧은 구간에만 빛이 선다. 가는 무지개 선이 흐르고, 그 위의 빛 알갱이가 상자 안쪽으로 흐리게 번진다. 둥근 모서리 곡선, 옆면, 윗면은 보통 테두리 색이다. 양 끝은 곡선이 시작하기 전에 옅어진다.
- **상태.** 턴이 도는 동안(`run`)에만 빛이 움직인다. 승인을 기다리면(`wait`) 빛이 멈추고 아래 변이 경고 색으로 고정된다. 움직임 줄이기에서는 멈춘 무지개 선이고, 쉬는 동안(`off`)에는 그리지 않는다.
- **같은 규칙을 따르는 곳.** 실행 중 도구 칩의 아래 변과 대화를 불러오는 동안 머리 줄 아래 선도 같은 빛을 쓴다.
- **값의 위치.** 빛깔 11개와 세기 값은 의미 토큰이 아니라 효과 컴포넌트 안의 값이다. 라이트 테마는 곱하기, 다크 테마는 더하기 혼합으로 겹친다.
- **구현.** 지금은 Fresnel `apps/desktop/src/views/effects/beam.tsx`와 `beam.css`에 있다. Caustic 컴포넌트로 옮기는 시점은 계획 문서에서 정한다.

## 정렬과 간격 리듬

- **줄 높이로 정렬하지 않는다.** 아이콘이나 컴포넌트를 글과 한 줄에 둘 때는 아이콘 상자의 높이를 옆 글의 줄 높이와 같게 둔다(`body` 13/18 옆 아이콘은 18px 상자 가운데). 글이 여러 줄이 될 수 있으면 아이콘을 첫 줄에 맞춘다(`items-start`와 줄 높이 상자). 여러 줄 묶음에 `items-center`를 쓰지 않는다. 높이가 정해진 컨트롤 안의 한 줄 글은 컨트롤 높이 안에서 가운데에 두고, 줄 높이가 컨트롤 높이를 밀어내지 않게 한다. 크기가 다른 글을 한 줄에 두면 기준선에 맞추고, 아이콘이 섞이면 첫 줄 상자에 맞춘다.
- **간격과 정렬은 한 체계다.** 구역 사이 간격은 한 화면에서 의미 간격 한 단계로 정하고 섞지 않는다. 형제 요소는 `gap`으로 띄우고 요소마다 margin을 붙이지 않는다. 같은 종류의 행은 시작선, 기준선, 끝선을 맞춘다.

## 움직임

1.0과 같다. 길이: quick 120, base 200, gentle 320, slow 480, shimmer 2200(ms). 곡선: standard, out, in, spring(`linear()`), linear. 즉각 반응은 quick과 ease-out, 위치 변화는 spring을 쓴다. `prefers-reduced-motion`이면 반복과 전환을 모두 멈춘다. 1.0의 agent 길이(4800)와 "에이전트 표지만 반복한다"는 규칙은 빛줄기 컴포넌트 안으로 옮긴다.

## 쌓임 순서

1.0과 같다. z-index: canvas 0, canvas-overlay 10, chrome 20, sticky 30, popover 40, dialog 60, toast 80, tooltip 90, palette 100.

## 정책

1. **강조는 잉크다.** 주 단추는 `surface-inverse` 바탕에 `text-inverse` 글이다. 색을 띤 강조 색상은 없다.
2. **상태 색은 상태만, 분류 색은 분류만 나타낸다.**
3. **에이전트는 빛줄기로만 나타낸다.** 장식으로 빛이나 반복 움직임을 쓰지 않는다.
4. **색은 토큰으로만 쓴다.** 컴포넌트에 색 값을 직접 적지 않는다. 대비는 위 "대비" 표대로 검사한다.
5. **입력란은 포커스를 스스로 보인다.** 1.0과 같다. 포커스된 입력란은 채움이 바뀐다. 단추와 다른 컨트롤은 키보드 포커스일 때만 2px 바깥 링을 보인다.

## 컴포넌트

**묶음(결정 D4).** Fresnel이 쓰는 컴포넌트는 `active` 묶음이다. 나머지는 지우지 않고 `reserve` 묶음으로 둔다. reserve 컴포넌트는 스펙을 그대로 두고, 문서 사이트와 카탈로그에서 따로 묶이며, 에이전트 기본 맥락에서 빠지고, G4를 건너뛴다. Fresnel이 쓰기 시작하면 `active`로 옮기고 그때 2.0 토큰으로 다시 만든다. 목록은 `COMPONENT-GROUPS.md`에 있다(active 50개, reserve 71개).

**2.0 컴포넌트 결정**(Fresnel `shared-components.md` 10절):
- `Alert`가 유일한 인라인 알림이다. 기본 변형은 보통 면에 상태 `-edge` 테두리, `text` 잉크, 상태 아이콘이다. 하위 변형 `soft`는 `-wash`로 채우고 `-text` 잉크를 쓰며, 안의 단추도 soft 단추다. `Toast`는 떠올랐다 사라지는 알림에만 쓴다.
- 지표 값은 `Stat` 하나로 그린다. 카드 틀은 선택이고 `aside`, `chart` 자리를 둔다. 라벨은 `body`에 `text-tertiary`다. 값은 틀이 없으면 `title-lg`, 카드 안이면 `stat`이고 둘 다 semibold다. 라벨과 값 사이는 4, 값과 aside·chart 사이는 8이다. 카드는 사방 16 여백, `radius-md`, `shadow-edge`다.
- 칩은 `xs` 20, `sm` 24 두 크기다.
- 상태 점은 모두 `DotOrb`로 그린다. 꽉 찬 상태 점은 없다.
- 제목과 라벨 옆의 개수는 글자로 쓴다. 개수 배지 컴포넌트는 두지 않는다.
- 설명은 `text-secondary`, 메타는 `text-tertiary`로 쓴다. 목록 제목은 medium(500)이다.

## Style props 규격 (결정 D8)

모든 active 컴포넌트는 아래 규격으로 style props를 둔다. 스펙의 `variants`와 `sizes`가 기준이고, 문서 사이트의 Playground는 스펙을 그대로 읽어 모든 축을 조작하게 한다.

**1. 축은 모양이 실제로 바뀔 때만 둔다.** 화면에서 차이가 없는 축은 그 컴포넌트에 두지 않는다. 1.0처럼 모든 컴포넌트에 공통 축을 기계적으로 붙이지 않는다.

**2. 공통 축은 이름과 값을 고정한다.** 공통 축을 두는 컴포넌트는 아래 값 가운데 일부만 쓸 수 있고, 새 값을 더하지 않는다.

| 축 | 값 | 기준 |
|---|---|---|
| `size` | `xs` `sm` `md` `lg` `xl` | 컨트롤은 `control-*` 높이(20, 24, 28, 32, 40), 행은 `row-*` 높이를 따른다. 기본값은 `md`다 |
| `tone` | `neutral` `success` `warning` `danger` `info` | 상태 색만 나타낸다. `agent`, `accent`는 없다. 강조는 `variant="solid"`와 `neutral`(잉크)로 나타낸다 |
| `variant` | `solid` `soft` `outline` `ghost` | 공통 네 값이다. 컴포넌트 고유 값은 스펙의 `description`에 이유를 적고 따로 둔다(예: tabs `underline`, input `sunken`, card `dashed`) |
| `radius` | `none` `xs` `sm` `md` `lg` `xl` `full` | 모서리 토큰 이름과 같다. 모서리를 바꿀 이유가 있는 컴포넌트(카드, 칩, 단추류, 떠 있는 패널)에만 둔다 |
| `shadow` | `none` `sm` `md` `lg` | "깊이" 표의 높이 그림자와 같다. 떠 있는 컴포넌트(카드, popover, menu, dialog, toast, floating-bar)에만 둔다 |

**3. 고유 축은 정해진 이름만 쓴다.**

| 축 | 뜻 | 예 |
|---|---|---|
| `placement` | 화면이나 기준 요소에 대한 위치 | dialog center/right/bottom, side-panel start/end |
| `orientation` | 배치 방향 | horizontal/vertical |
| `kind` | 내용의 종류 | code-diff add/remove, agent-request proposal/review |
| `status` | 진행 상태 | pending/answered, idle/working |
| `author` | 말한 쪽 | user/agent/system |
| `layout` | 안쪽 배치 모양 | alert inline/page, choice-group card/tile |

이 표에 없는 축이 필요하면 먼저 이 표에 더한다. 같은 뜻을 다른 이름으로 두지 않는다.

**4. 다른 축과 뜻이 겹치는 축은 합친다.** meter `level`과 card-stat `deltaTone`은 `tone`으로, chip `shape`는 `radius`로, side-panel `side`는 `placement`로, choice-group `appearance`는 `layout`으로 합친다. accent가 없어지면서 뜻이 사라진 `eyebrowStyle`, `iconTone`, `selectedFill`과 자식 내용으로 알 수 있는 segmented-control `content`는 지운다.

## 브라우저 기준

OKLCH, `color-mix()`, `linear()` 곡선: Chrome·Edge 113 이상, Safari 17 이상, Firefox 128 이상. squircle 모서리는 Chromium 139 이상이 필요하고, 그 밖에서는 위에 적은 대로 원호로 그린다.

## 2.0에서 다루지 않는 것

- 터미널 색(`ansi-*`)과 확장 문법 강조.
- 고대비 테마. 검사기는 `themes`의 세 번째 항목을 이미 받는다.
- 디자인 캔버스 토큰(아트보드 선택, 안내선, 눈금자).
