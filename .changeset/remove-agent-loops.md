---
'@caustic-ui/tokens': major
'@caustic-ui/react': major
---

Remove the looping agent utilities that no component uses: the `.cs-agent` ring and the `.cs-orb` orb (with `.cs-sm`, `.cs-lg`, `.cs-dot`) from the base CSS, and the `agent-rim` and `animate-agent` Tailwind utilities. Repeating motion is kept for indicators of running work, so the `orb` utility stays for running items.

The agent pin of `CanvasComment` keeps its spectrum orb but no longer spins: the pin names the author, it is not running work.
