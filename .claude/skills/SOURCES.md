# Installed design skills

Vendored copies of third-party Claude Code skills. To update one, re-copy it from its source at a newer commit.

| Skills | Author | Source | Commit | License |
|---|---|---|---|---|
| `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`, `emil-design-eng`, `find-animation-opportunities`, `gestures`, `improve-animations`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations`, `write-swift` | Emil Kowalski | https://github.com/emilkowalski/skills | `cdc447a` | MIT (`LICENSE-emilkowalski`) |
| `impeccable` (+ `.claude/agents/impeccable-*.md`) | Paul Bakaus | https://github.com/pbakaus/impeccable | `89dd7ea` (v4.12.0) | Apache 2.0 (`impeccable/LICENSE`, `impeccable/NOTICE.md`) |
| `design-taste-frontend` | Leon Lin (Leonxlnx) | https://github.com/Leonxlnx/taste-skill | `952435f` (v2.5.1) | MIT (`design-taste-frontend/LICENSE`) |
| `awesome-design-md` (84 site DESIGN.md files in `designs/`; `SKILL.md` written for this repo) | VoltAgent | https://github.com/VoltAgent/awesome-design-md | `fcc7028` | MIT (`awesome-design-md/LICENSE`) |
| `img2threejs` | img2threejs project | https://github.com/img2threejs/img2threejs | `0c0c49b` (v2.0.1) | Apache 2.0 (`img2threejs/LICENSE`) |

Notes:
- Impeccable's optional auto-check hooks (run its detector after every edit and at turn end) are **not** enabled. Its launcher downloads a checksum-verified engine binary from the project's GitHub releases on first use.
- `design-taste-frontend` declares its own Stop hook in its SKILL.md frontmatter, which runs `node scripts/gate.mjs` only while that skill is active. Its checks use Node and a headless browser.
- `img2threejs` was copied as the whole repository (minus `.git`/`.github`) because its SKILL.md calls the Python tools in `forge/` and reads `grimoire/` and `docs/`. Those tools need Python 3.10+; its optional plugin harness (`npx @img2threejs/img2`) is **not** installed.
