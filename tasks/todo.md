# rudi-moodi: build plan

Design: Frontend Mentor mood tracking app (Figma, light only). Decisions: `INSTRUCTIONS.md`. Spec: `docs/figma-spec.md`.
Reference builds: `../rudi-notes`, `../rudi-exchange` (same stack, same auth glue).

## Plan
- [ ] Scaffold Next.js 16 + Tailwind v4 + pnpm, pinned `rudiment-ui@0.13.0`, `.mcp.json`, CLAUDE.md
- [ ] Theme: Figma tokens onto `--rudi-*` (light as designed, plus a derived dark and system mode), Reddit Sans, light gradient
- [ ] Assets: mood emoji SVGs (large colored + small white), logo mark
- [ ] Database: migration for `profiles` (name, avatar) and `mood_entries` (one per user per day)
- [ ] Auth: login, signup (email confirmation), forgot/reset password, callback handler, session refresh
- [ ] Onboarding: name + avatar (≤250KB PNG/JPEG) before first use
- [ ] Home: greeting + date, "Log today's mood" CTA or today's mood/sleep/reflection cards, averages (last 5 vs previous 5), trends chart with hover/focus popover, empty and few-logs states
- [ ] Log mood dialog: 4 steps (mood, ≤3 tags with error, reflection ≤150 chars, sleep), progress bar, validation errors
- [ ] Profile menu (name, email, Settings, Logout) + Settings dialog (name, avatar, theme)
- [ ] Rudiment UI branded favicon, apple icon, OG/Twitter card, manifest
- [ ] Document non-Rudiment pieces in `docs/custom-ui.md`
- [ ] Verify: tsc, lint, build, browser check at 1440/768/375, light and dark
- [ ] Public GitHub repo `somecallmejosh/rudiment-ui-moodi`, push to `main`
- [ ] Netlify project `rudi-ui-moodi` on team `somecallmejosh`, deploy (DB auto-provisions)
- [ ] User: enable Identity in the dashboard, link repo for continuous deploys, sign up so signed-in flows can be tested
- [ ] README
