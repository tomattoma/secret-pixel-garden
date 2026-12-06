# AGENTS.md

## Scope
Maintain the four-page static Secret Pixel Garden portfolio. Preserve the approved cream/sage pixel-garden design and existing English layout.

## Conventions
- Use semantic HTML, scoped CSS and vanilla JavaScript; avoid unnecessary dependencies.
- Keep EN, kk and ru translations consistent in `i18n.js`; preserve artist names, song titles, project names and brands.
- Preserve existing assets and relative paths; never replace entire asset directories unnecessarily.
- Do not add private identifiers, grades, phone numbers, credentials or unverified claims.
- Preserve keyboard access, meaningful alt text, visible focus and reduced-motion behavior.

## Commands
Use VS Code Live Server or `python -m http.server 8000`. Run `node --check <file.js>` for every modified JavaScript file. Review `git diff` and `git status` before committing.

## Acceptance criteria
All four pages load; local assets resolve; language switching works without manual refresh and persists; interactions remain functional; desktop and mobile content remains readable; external links are safe; no secrets are committed. Verify hosted HTTPS separately.

## Review workflow
Inspect exact current files before editing. Make focused changes, document tests actually executed and distinguish pending checks. Do not claim browser or deployment tests without evidence. Ask the author to approve content and translation changes. Use meaningful commits.
