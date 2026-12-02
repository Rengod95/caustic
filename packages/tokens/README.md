# `@caustic-ui/tokens`

Semantic light, dark, and compact density tokens engineered so readability, elevation, and hierarchy hold across high-density SaaS apps — with clean boundaries for brand overrides and bilingual Hangul typography (`SUIT`).

## Usage

```css
/* Import base tokens + Tailwind CSS v4 @theme mapping */
@import "@caustic-ui/tokens/caustic.css";
@import "@caustic-ui/tokens/theme.css";

/* Optional Hangul & CJK punctuation face */
@import "@caustic-ui/tokens/fonts.css";
```

Most apps using `@caustic-ui/react` do not need to import tokens manually — `@caustic-ui/react/styles.css` includes both `caustic.css` and `theme.css`.

## Subpath Exports

| Import path | Output |
|---|---|
| `@caustic-ui/tokens/caustic.css` | CSS custom properties (`:root`, `[data-theme="dark"]`, `[data-density="compact"]`) |
| `@caustic-ui/tokens/theme.css` | Tailwind CSS v4 `@theme` bindings |
| `@caustic-ui/tokens/fonts.css` | `@font-face` declarations for self-hosted `SUIT` subsets |
| `@caustic-ui/tokens/tokens` | ESM token metadata and contrast specs (`dist/tokens.mjs`) |
| `@caustic-ui/tokens/contrast` | Build-verified WCAG contrast pair results (`dist/contrast.json`) |

## License

MIT
