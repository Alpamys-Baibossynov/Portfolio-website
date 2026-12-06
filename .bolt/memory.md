# Project memory

## Product intent & audience

- Trilingual (EN / RU / KZ) personal portfolio for a student (Alpamys Baybosynov); audience is recruiters, peers, and general public.
- Sections: hero intro, KBTU education (Information Systems major + periods), school №127 background, completed subjects as tags (21 subjects), hobbies, achievements timeline (gold medal, President olympiad), projects with real public links (Watchlist, University Registration System), future plans (three items), contact links, footer privacy statement.
- Extracurricular activities section was removed entirely (content, page, layout) — no longer part of the site.
- Privacy stance (hard constraint): no private IDs, addresses, phone numbers, grades, or login forms; no data collection; only public links.
- Real identity, contact details, project links now in place; portrait photo may still be a placeholder.

## Brand personality & voice

- Personal but professional; friendly student tone suitable for academic/recruiter audiences.
- All copy authored in all three languages with equal quality, matching the English source; English is the canonical section that RU/KZ are synced to.

## Visual design & UX direction

- Responsive single-page layout; hero + card-based education section + tag list for subjects + timeline for achievements; no activities section anymore.
- Language switcher in header (EN / RU / KZ) with instant switching, no reload; persists choice via storage, defaults from browser locale.
- Smooth scrolling; Lucide icons for section decoration; hobby icons updated to match current hobby list (literature, gaming, cooking, pop culture).
- Built with Vite + React + Tailwind; keeps template defaults (JSX, Tailwind classes, lucide-react only).

## Decisions, constraints & rationale

- Content architecture: all copy for the three languages lives in a single `content.ts` file; components are layout-only (strict copy/layout separation). RU/KZ sections mirror updated EN.
- Language handled via a small context hook; switching is client-side and instant.
- Static site, no backend — nothing to persist beyond language preference.
- Uses `@/` path alias for module imports.

## Open questions & assumptions

- Portrait photo status unclear — may still be a placeholder.
- Assumed all three language versions carry identical content (no locale-specific omissions); EN is the source of truth for syncs.
- Assumed "safe links" means only public profile/project URLs.