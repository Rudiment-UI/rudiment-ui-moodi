# rudi-moodi: build plan

Design: Frontend Mentor mood tracking app (Figma, light only). Decisions: `INSTRUCTIONS.md`. Spec: `docs/figma-spec.md`.
Reference builds: `../rudi-notes`, `../rudi-exchange` (same stack, same auth glue).

## Plan
- [x] Scaffold Next.js 16 + Tailwind v4 + pnpm, pinned `rudiment-ui@0.13.0`, `.mcp.json`, CLAUDE.md
- [x] Theme: Figma tokens onto `--rudi-*` (light as designed, plus a derived dark and system mode), Reddit Sans, light gradient
- [x] Assets: mood emoji SVGs (large colored + small white), logo mark
- [x] Database: migration for `profiles` (name, avatar) and `mood_entries` (one per user per day)
- [x] Auth: login, signup (email confirmation), forgot/reset password, callback handler, session refresh
- [x] Onboarding: name + avatar (≤250KB PNG/JPEG) before first use
- [x] Home: greeting + date, "Log today's mood" CTA or today's mood/sleep/reflection cards, averages (last 5 vs previous 5), trends chart with hover/focus popover, empty and few-logs states
- [x] Log mood dialog: 4 steps (mood, ≤3 tags with error, reflection ≤150 chars, sleep), progress bar, validation errors
- [x] Profile menu (name, email, Settings, Logout) + Settings dialog (name, avatar, theme)
- [x] Rudiment UI branded favicon, apple icon, OG/Twitter card, manifest
- [x] Document non-Rudiment pieces in `docs/custom-ui.md`
- [x] Verify: tsc, lint, build, browser check at 1440 and mobile (tablet width and dark theme not yet checked)
- [x] Public GitHub repo `somecallmejosh/rudiment-ui-moodi`, push to `main`
- [x] Netlify project `rudi-ui-moodi` on team `somecallmejosh`, deploy (DB auto-provisions)
- [ ] User: link repo for continuous deploys, sign up so signed-in flows can be tested
- [x] README

## Review (2026-12-05)

**Checks run:** `tsc --noEmit`, `pnpm lint`, `pnpm build`, and a production deploy to https://rudi-ui-moodi.netlify.app. Migration `0001` is applied on production (`netlify database status --branch production`). Identity answers on `/.netlify/identity/settings` (email signup on, autoconfirm off).

**Checked in Chrome with sample data (temporary preview page, since removed):** dashboard at 1440 and mobile width; today's cards, averages with trend text, chart with hover card, mobile chart scroll starting at the newest bar; log-mood dialog steps 1–2 with the "select a mood" and "maximum of 3 tags" errors; login page locally and on production; signed-out `/` redirects to `/login`.

**Found and fixed during testing:**
- `text-preset-*` utilities were dropped by tailwind-merge next to `text-ink`; renamed to `preset-*`
- the dialog token can't take a gradient, so the dialog was transparent; gradient now set with `background-image`
- the Figma emoji SVGs were upside down; rotated in the files
- long month names overlapped on the chart axis; long months are now abbreviated

**Not exercised yet (needs a signed-in account on production):** sign-up confirmation email, onboarding with a picture upload, saving a check-in (steps 3–4), settings save, logout, password reset.
