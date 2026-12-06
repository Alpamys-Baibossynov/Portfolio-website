# Project memory

## Product intent & audience

- Trilingual (EN / RU / KZ) personal portfolio for a student (Alpamys Baybosynov); audience is recruiters, peers, and general public.
- Sections: hero intro, KBTU education (Information Systems major + periods), school №127 background, completed subjects as tags (21 subjects), hobbies, achievements timeline (gold medal, President olympiad), projects with real public links (Watchlist, University Registration System), future plans (three items), contact links, footer privacy statement.
- Extracurricular activities / Student Life section fully removed from content and navigation.
- Privacy stance (hard constraint): no private IDs, addresses, phone numbers, grades, or login forms; no data collection; only public links.
- Real identity, contact details, project links in place; portrait photo still unresolved (placeholder vs. real photo vs. text-only hero — user has not yet answered).

## Brand personality & voice

- Personal but professional; friendly student tone suitable for academic/recruiter audiences.
- All copy authored in all three languages with equal quality, matching the English source; English is the canonical section that RU/KZ are synced to.
- Kazakh copy must use correct Cyrillic (Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ).

## Visual design & UX direction

- Responsive single-page layout; hero + card-based education section + tag list for subjects + timeline for achievements.
- Header nav (all languages): About, Education, Hobbies, Achievements, Projects, Plans, Contact — anchor links with smooth scroll; desktop and mobile menus share the same list.
- Language switcher (EN / RU / KZ) with instant switching, no reload; persists choice, defaults from browser locale; `<html lang>` must update dynamically on switch.
- Nav density note: seven desktop links fit at medium widths; adding more will trigger the mobile menu earlier.
- Semantic HTML with ARIA and alt text on images required by project docs.

## Decisions, constraints & rationale

- README.md/AGENTS.md are authoritative project docs: static site only, exactly four files (`index.html`, `style.css`, `translations.js`, `app.js`); React/Vite/TypeScript ruled out as unnecessary heavy framework. Site is being converted from the current React+Vite+TS stack (with `content.ts` and a language context hook) to this vanilla structure; `src/` and build configs to be removed so no dead code remains.
- Copy/layout separation preserved in the conversion: all kk/ru/en copy lives in `translations.js` (ported 1:1 from `content.ts`, including nav labels); components/HTML are layout-only.
- `app.js` handles the switcher, dynamic `<html lang>`, and language persistence.
- `.bolt/prompt` global instructions (JSX/Tailwind defaults, `@/` alias) apply to template work but the four-file static structure governs this portfolio per AGENTS.md.
- No backend; only persisted state is language preference.
- Local preview via `python3 -m http.server 8000`; acceptance: every section works in all three languages on desktop and mobile, static HTTPS hosting ready.
- When adding/editing sections, nav labels and section anchor ids must both be updated across all three languages (a past edit briefly dropped a heading — verify headings after nav edits).

## Open questions & assumptions

- Awaiting user's portrait decision: drop image for text-only hero, or supply a real photo (placeholder conflicts with "no placeholders" acceptance criterion).
- Assumed all three language versions carry identical content (no locale-specific omissions); EN is the source of truth for syncs.
- Assumed "safe links" means only public profile/project URLs.