# Project memory

## Product intent & audience

- Trilingual (EN / RU / KZ) personal portfolio for a student (Alpamys Baybosynov); audience is recruiters, peers, and general public.
- Sections: hero intro, KBTU education (Information Systems major + periods), school №127 background, completed subjects as tags (21 subjects), hobbies, achievements timeline (gold medal, President olympiad), projects with real public links (Watchlist, University Registration System), future plans (three items), contact links, footer privacy statement.
- Extracurricular activities / Student Life section fully removed from content and navigation.
- Privacy stance (hard constraint): no private IDs, addresses, phone numbers, grades, or login forms; no data collection; only public links. Privacy notice wording refined across all three languages: states the only stored item is the chosen language, kept in the user's own browser.
- Hero is now text-only (stock portrait removed, left-aligned layout with name, role, tagline, buttons) — resolved the portrait question.

## Brand personality & voice

- Personal but professional; friendly student tone suitable for academic/recruiter audiences.
- All copy authored in all three languages with equal quality; English canonical for RU/KZ syncs (enforced via TypeScript types in `content.ts` — user considers this architecture safe, do not change).
- Kazakh copy must use correct Cyrillic (Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ).

## Visual design & UX direction

- Responsive single-page layout; hero + card-based education section + tag list for subjects + timeline for achievements.
- Header nav (all languages): About, Education, Hobbies, Achievements, Projects, Plans, Contact — anchor links with smooth scroll.
- Mobile menu collapses below the `lg` breakpoint (not earlier `md`), so seven links incl. long Kazakh labels never squeeze on medium screens.
- Language switcher (EN / RU / KZ): instant switching, no reload; persists choice (wrapped in try/catch so private-mode/blocked storage degrades gracefully), defaults from browser locale; `<html lang>` updates dynamically.
- Accessibility: skip-to-content link (first Tab press) targeting `#main-content`; ARIA labels for mobile menu ("Menu"/"Меню"/"Мәзір"), language group, and skip link are localized and switch with language.
- Footer contrast fixed — copyright/privacy text darkened to readable levels.
- Semantic HTML with ARIA and alt text on images required.

## Decisions, constraints & rationale

- **Stack decision (reversed earlier doc):** staying on React + Vite + TypeScript (not the vanilla four-file conversion). Rationale: builds into pure static files in `dist/` for InfinityFree hosting. User will update README.md and AGENTS.md themselves to describe the React structure — docs currently still describe the vanilla four-file setup (`index.html`, `style.css`, `translations.js`, `app.js`) and are temporarily out of date.
- Copy lives in `content.ts` (kk/ru/en, TypeScript types enforce synchronization); components are layout-only. Do not refactor this architecture.
- `@supabase/supabase-js` removed as an unused dependency; site is fully static, no backend. Only persisted state is language preference.
- `.bolt/prompt` global instructions (JSX/Tailwind defaults, `@/` alias, lucide-react icons) apply.
- Local preview / acceptance: every section works in all three languages on desktop and mobile; static HTTPS hosting (InfinityFree) ready.
- When adding/editing sections, nav labels and section anchor ids must both be updated across all three languages (a past edit briefly dropped a heading — verify headings after nav edits).

## Open questions & assumptions

- Assumed all three language versions carry identical content (no locale-specific omissions); EN is the source of truth for syncs.
- Assumed "safe links" means only public profile/project URLs.
- Docs (README.md / AGENTS.md) update to React structure is pending on the user — confirm when done.