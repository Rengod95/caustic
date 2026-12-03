# `@caustic-ui/tokens`

Semantic light, dark, and compact density tokens engineered so readability, elevation, and hierarchy hold across high-density SaaS apps — with clean boundaries for brand overrides and bilingual Hangul typography (`SUIT`).

## Usage

```css
/* Import base tokens + Tailwind CSS v4 @theme mapping */
@import "@caustic-ui/tokens/caustic.css";
@import "@caustic-ui/tokens/theme.css";
```

Most apps using `@caustic-ui/react` do not need to import tokens manually — `@caustic-ui/react/styles.css` includes both `caustic.css` and `theme.css`.

## Fonts (Zero Redistribution)

`@caustic-ui/tokens` is **100% pure MIT**: it ships no font binaries and never emits remote `@import` calls in `caustic.css` or `caustic.tokens.css` (safe for Electron CSP and offline apps). `@caustic-ui/tokens/tokens` exports `fontHref` (Geist & Geist Mono on Google Fonts), `suitFontHref` (SUIT Variable v2.0.5 CSS on jsDelivr), and `hangulUnicodeRange`.

Configure runtime fonts for your framework with `@caustic-ui/cli`:

```sh
npx @caustic-ui/cli fonts          # auto-detects Electron (local), Next.js (next), or web (cdn)
npx @caustic-ui/cli fonts local    # downloads SHA-256-verified SUIT-Variable.woff2 + OFL.txt locally
```

## Subpath Exports

| Import path | Output |
|---|---|
| `@caustic-ui/tokens/caustic.css` | CSS custom properties (`:root`, `[data-theme="dark"]`, `[data-density="compact"]`) |
| `@caustic-ui/tokens/theme.css` | Tailwind CSS v4 `@theme` bindings |
| `@caustic-ui/tokens/tokens` | ESM token metadata, font URLs (`fontHref`, `suitFontHref`, `hangulUnicodeRange`), and contrast specs (`dist/tokens.mjs`) |
| `@caustic-ui/tokens/contrast` | Build-verified WCAG contrast pair results (`dist/contrast.json`) |

## License

MIT
