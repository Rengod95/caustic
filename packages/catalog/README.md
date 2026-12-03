# `@caustic-ui/catalog`

Machine-readable component catalog and Design Grammar v2 specification for Caustic. Built so Claude Code, Cursor, Codex, MCP servers, and static checks enforce your UI rules without guessing component props or semantic tokens.

## Install

```bash
npm install @caustic-ui/catalog
```

## Subpath Exports

| Import | Description |
|---|---|
| `@caustic-ui/catalog` | Full typed `catalog`, `grammar`, schemas, and prompt helpers (`promptFor`, `componentPrompt`, `recipePrompt`) |
| `@caustic-ui/catalog/catalog.json` | Static JSON catalog of components, variants, events, slots, roles, and examples |
| `@caustic-ui/catalog/grammar.json` | Machine-readable Design Grammar v2 (`CL`, `SL`, `TL`, `GL`, `PL1–PL6`) |
| `@caustic-ui/catalog/grammar.md` | Compiled Markdown reference for Design Grammar v2 |
| `@caustic-ui/catalog/DESIGN.md` | Compiled Markdown design grammar |
| `@caustic-ui/catalog/llms.txt` | Compact `llms.txt` index |
| `@caustic-ui/catalog/llms-full.txt` | Complete offline markdown bundle |

## License

MIT
