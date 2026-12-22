# Source and license — `parallax-scroll`

- **Skill:** `design-parallax-scroll` (installed here as `parallax-scroll`)
- **Repository:** [Intense-Visions/harness-engineering](https://github.com/Intense-Visions/harness-engineering)
- **Source path:** `agents/skills/claude-code/design-parallax-scroll/SKILL.md`
- **Source commit:** `daf9bd8aa68a2bf9b2182d726d80dfcaf4468825` (2026-04-09)
- **License:** MIT — Copyright (c) 2026 Intense Visions, Inc. Full text in `LICENSE.txt`.
- **Installed:** 2026-12-22 for OpenCode.

## Local changes

- Added YAML frontmatter (`name`, `description`, `license`) and an attribution comment at the top of `SKILL.md` so OpenCode can discover the skill.
- Left the knowledge body unchanged.
- Added `PROJECT-NOTES.md` with GoBacolod-specific application rules. That file is local and is not part of the upstream skill.
- The site-specific rollout plan lives in `docs/PARALLAX_PLAN.md`.

## Alternatives reviewed

| Skill | Why it was not chosen as the primary skill |
|---|---|
| [MengTo/Skills — cinematic-scroll-storytelling](https://github.com/MengTo/Skills) (MIT) | Strong for cinematic GSAP + Lenis storytelling, but prescribes smooth-scroll hijacking, preloaders, blur reveals, and pinned scenes that conflict with this site's restrained blueprint direction and zero-dependency stack. Useful as a reference if a cinematic campaign page is ever built separately. |
| [therealvandad/claude-web-skills — web-motion-parallax-and-scroll-driven](https://github.com/therealvandad/claude-web-skills) (MIT) | Good concise CSS-only reference, but narrower than the chosen skill on performance budgets, rate differentials, sticky patterns, anti-patterns, and reduced-motion fallbacks. |
| [Dragoon0x/optik — scroll-fx](https://github.com/Dragoon0x/optik) (Apache-2.0) | Very small; useful quick rules, but not enough depth to plan and review a full scroll system. |

When updating the upstream skill, preserve the local frontmatter/attribution and keep project-specific rules in `PROJECT-NOTES.md`.
