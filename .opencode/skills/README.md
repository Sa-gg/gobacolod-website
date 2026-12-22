# Installed OpenCode skills

| Skill | Location | Use for |
|---|---|---|
| `frontend-design` | `.opencode/skills/frontend-design/SKILL.md` | Visual direction on new UI or redesigns: palette, typography, layout, distinctive identity, copy, restraint. |
| `parallax-scroll` | `.opencode/skills/parallax-scroll/SKILL.md` (+ `PROJECT-NOTES.md`) | Planning, implementing, and reviewing scroll-linked motion: parallax depth, sticky sections, scroll-triggered reveals, performance, reduced-motion fallbacks. |

## How to combine them

- **Regular UI / layout / styling:** load `frontend-design`; read `DESIGN.md` first.
- **Parallax or scroll motion:** load `parallax-scroll` + its `PROJECT-NOTES.md`, keep `frontend-design` as the visual guardrail, follow `docs/PARALLAX_PLAN.md`, and respect `DESIGN.md` tokens.
- Do not add a third overlapping motion skill without removing or superseding one. The two skills are complementary, not substitutes.
- The project borrows reference guidance only (no installed skill) from [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance): the stricter `@supports ((animation-timeline: view()) and (animation-range: entry))` gate, `overflow: clip` guidance, and current Baseline/compositor notes are recorded in `parallax-scroll/PROJECT-NOTES.md` and `docs/PARALLAX_PLAN.md`.

## Sources and licenses

- `frontend-design`: [anthropics/skills](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) — license in `.opencode/skills/frontend-design/LICENSE.txt`.
- `parallax-scroll`: [Intense-Visions/harness-engineering — design-parallax-scroll](https://github.com/Intense-Visions/harness-engineering) at commit `daf9bd8aa68a2bf9b2182d726d80dfcaf4468825`, MIT — license and details in `.opencode/skills/parallax-scroll/`.
