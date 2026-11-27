# 컴포넌트 묶음: active와 reserve

결정 D4(Fresnel `docs/review/design-system/caustic-plan.md`)에 따라 Caustic 컴포넌트 126개를 두 묶음으로 나눈다. 이 목록은 2026-11-25에 Fresnel 소스를 읽어 뽑았고, 2026-11-26에 4단계 컴포넌트 12개를 더했다. 2026-11-27에 `dot-orb`, `drawn-check`, `kind-glyph`, `kind-tile`, `info-tip`, `confirm-dialog`, `form-layout` 7개를 뺐다(아래 "뺀 컴포넌트").

## 뽑은 방법

- Fresnel의 `apps`, `packages`, `plugins` 아래 `.ts`, `.tsx`에서 `@caustic/react` import 이름을 모았다.
- 각 이름을 `packages/react/src/components/<id>/index.ts`의 export와 맞춰 컴포넌트로 바꿨다.
- 목업(`apps/desktop/mockups`)에서만 쓰는 컴포넌트는 reserve로 본다. 목업은 제품 화면이 아니다.
- `cn`, `ToneScope` 같은 공용 도구는 컴포넌트가 아니어서 세지 않는다.
- 4단계 컴포넌트 12개(`caption`부터 `shimmer-text`까지)는 아직 `@caustic/react`로 import되지 않는다. Fresnel 제품 화면이 같은 기능을 사본으로 쓰므로, 4단계에서 Caustic으로 옮기는 대상으로 보고 active에 넣었다(근거: Fresnel `docs/review/design-system/shared-components.md`, `settings.md`, `convo.md`). `shimmer-text`의 에이전트 빛 정의는 아직 정해지지 않았다(Fresnel `README.md` 5절 Q1, Q2).

## active (57개)

Fresnel 제품 화면이 쓰는 컴포넌트다. 3단계(기존 50개)와 4단계(12개 추가)에서 2.0 토큰으로 옮기고 기준 그림을 다시 승인한다.

2026-11-27 카드 분리: Card 하나가 맡던 역할을 나눠 `app-tile`(플러그인 타일, 메뉴가 타일 밖 형제)과 `notice-card`(제목, 한 문장, 닫기, 동작 줄의 알림 카드)를 active에 더했다(55개에서 57개). 둘 다 Card 컴포넌트가 아니라 카드 면 토큰 위에 만든다.

`accordion`, `activity-tree`, `agent-request`, `alert`, `app-tile`, `badge`, `button`, `caption`, `card`, `card-stat`, `checkbox`, `chip`, `choice-group`, `code-diff`, `combobox`, `context-analytics`, `copy-line`, `dialog`, `empty-state`, `field`, `floating-bar`, `icon-button`, `input`, `kbd`, `list`, `list-description`, `list-navigation`, `list-row-button`, `menu`, `message`, `meter`, `notice-card`, `number-field`, `popover`, `progress`, `radio-group`, `screen-header`, `scroll-area`, `section-header`, `segmented-control`, `select`, `settings-list`, `sheet`, `shimmer-text`, `side-panel`, `skeleton`, `status-dot`, `stepper`, `switch`, `table`, `tabs`, `tag-input`, `textarea`, `timeline`, `toast`, `tooltip`, `zoom-control`

## 뺀 컴포넌트 (2026-11-27 검토)

- `dot-orb`, `drawn-check`, `kind-glyph`는 컴포넌트가 아니라 아이콘이다. `packages/react/src/icons/`로 옮겼고 `@caustic/react/icons`에서 import한다(`DotOrb`, `ProgressOrb`, `DrawnCheck`, `KindGlyph`). 체크박스의 체크 그리기(`draw`)는 그대로 지원한다.
- `kind-tile`은 `IconButton`으로 대체했다. `IconButton`의 soft, subtle, solid 면이 kind-tile의 색(카테고리 면과 잉크)을 쓴다. 종류별 색(`inject` 등)은 아이콘 쪽 `KindGlyph`의 몫이다.
- `info-tip`은 `IconButton`(`size="xs"`, `Info` 아이콘)에 `Tooltip`을 씌우는 방식으로 대체했다.
- `confirm-dialog`는 `Dialog kind="alert"`로 대체했다.
- `form-layout`은 지웠다. 폼은 그때그때 `Field`를 `gap`으로 쌓아 만든다.
- 카테고리 색 표(`category.ts`)는 `packages/react/src/lib/category.ts`로 옮겼다.

## reserve (71개)

지금 Fresnel 제품 화면이 쓰지 않는 컴포넌트다. 지우지 않고 남긴다.

- 스펙에 묶음 표시를 달고, 문서 사이트와 카탈로그(`catalog.json`, `llms.txt`)에서 따로 묶는다. 에이전트 맥락의 기본 목록에서 뺀다.
- 2단계 클래스 이름 변환은 기계적으로 함께 받는다. G4(기준 그림)는 건너뛴다.
- Fresnel이 쓰기 시작하면 active로 옮기고, 그때 2.0 토큰으로 다시 만들고 기준 그림을 승인한다.

`agent-cursor`, `agent-work-area`, `alias-chain`, `alignment-pad`, `angle-dial`, `app-shell`, `auto-layout`, `avatar`, `breadcrumb`, `button-group`, `calendar`, `canvas-artboard`, `canvas-comment`, `canvas-guide`, `canvas-hint`, `canvas-ruler`, `canvas-selection`, `change-detail`, `channel-slider`, `code-realization`, `color-picker`, `color-tile`, `color-well`, `command-palette`, `compare-view`, `composer`, `constraints-control`, `contrast-insight`, `corner-radius`, `date-picker`, `easing-curve`, `effect-editor`, `export-controls`, `expression-editor`, `file-upload`, `font-options`, `foundation-toolbar`, `frame-label`, `gradient-editor`, `grid-tracks`, `hex-input`, `image-fill`, `import-panel`, `inspector-bindings`, `inspector-panel`, `layer-tree`, `motion-timeline`, `node-graph`, `otp-input`, `pagination`, `paint-well`, `picker-trigger`, `plan`, `policy-findings`, `position-size`, `property-stack`, `reading-order`, `resize-handle`, `separator`, `slider`, `stack-row`, `stroke-editor`, `suggestions`, `system-row`, `text-properties`, `theme-gallery`, `thinking`, `toggle-group`, `token-diff`, `token-graph`, `tool-call`

이 가운데 다음 12개는 Fresnel 목업에서만 쓴다. 목업을 제품 화면으로 옮길 때 active 후보가 된다.

`app-shell`, `composer`, `date-picker`, `file-upload`, `inspector-panel`, `layer-tree`, `node-graph`, `plan`, `resize-handle`, `theme-gallery`, `thinking`, `tool-call`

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
