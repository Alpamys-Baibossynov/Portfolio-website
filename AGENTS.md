---

### `AGENTS.md`

```markdown
# AGENTS.md

## Scope & Boundaries
- You are assisting with a static personal portfolio website supporting Kazakh (`kk`), Russian (`ru`), and English (`en`).
- Keep changes strictly within the requested files and task scope.
- Do not add backend servers, login walls, paid services, or heavy unnecessary frameworks.
- Never insert private personal data (student IDs, addresses, phone numbers, grades) or secrets/API keys.

## Commands
- Preview locally: `python3 -m http.server 8000` (or open `index.html` in a browser).
- Inspect changes before committing: `git status` and `git diff`.

## Coding & Content Conventions
- Separate localized strings from HTML structure and CSS rules.
- Maintain UTF-8 encoding across all files and update `document.documentElement.lang` (`kk`, `ru`, `en`) when the language changes.
- Preserve all Kazakh (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`) and Russian Cyrillic characters accurately; never leave untranslated placeholders in active UI text.
- Write clean, semantic HTML5, accessible labels/ARIA attributes where needed, and `alt` attributes on images.
- Remove unused files, dead code, and fabricated claims.

## Acceptance Criteria
- Every section and UI control works in `kk`, `ru`, and `en` across desktop and mobile viewports.
- Language switching works smoothly across all sections and updates metadata/attributes cleanly.
- Code is clean, well-structured, free of placeholder text or exposed secrets, and ready for static hosting over HTTPS.