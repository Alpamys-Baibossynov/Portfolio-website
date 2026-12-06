# Project memory

## Product intent & audience

- Trilingual (EN / RU / KZ) personal portfolio site for a student; audience is recruiters, peers, and general public.
- Required sections: hero intro, KBTU university education (major + periods), high school, completed subjects as tags, hobbies, achievements timeline, extracurricular activities, projects with safe public links, future plans, contact links, footer privacy statement.
- Privacy stance (hard constraint): no private IDs, addresses, phone numbers, grades, or login forms; no data collection; only public links.
- Placeholder identity in place ("Aidar Serik", contact handles, project links, portrait photo) — awaiting real details from user.

## Brand personality & voice

- Personal but professional; friendly student tone suitable for academic/recruiter audiences.
- All copy authored in all three languages with equal quality; not machine-translation-shaped.

## Visual design & UX direction

- Responsive single-page layout with distinct sections per topic; hero + card-based education section + tag list for subjects + timeline for achievements.
- Language switcher in header (EN / RU / KZ) with instant switching, no reload; persists visitor's chosen language via storage and defaults from browser locale.
- Smooth scrolling; Lucide icons for section decoration (note: no `Chess` icon in this lucide version — use alternatives like `Crown`).
- Built with Vite + React + Tailwind; keeps template defaults (JSX, Tailwind classes, lucide-react only).

## Decisions, constraints & rationale

- Content architecture: all copy for the three languages lives in a single separate content file; components are layout-only (strict copy/layout separation).
- Language handled via a small context hook; language switching is client-side and instant.
- Static site, no database or backend — nothing to persist beyond language preference.
- Uses `@/` path alias for module imports.

## Open questions & assumptions

- Real name, contact details (email, GitHub, LinkedIn, Telegram), project links, and portrait photo are placeholders — user must supply actual values.
- Assumed all three language versions carry identical content (no locale-specific omissions).
- Assumed "safe links" means only public profile/project URLs.