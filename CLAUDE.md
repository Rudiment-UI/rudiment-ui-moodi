@AGENTS.md

# rudi-moodi

Mood and sleep tracker from the Frontend Mentor mood tracking design (`docs/figma-spec.md`), built with Rudiment UI, Next.js 16 (App Router, Cache Components), Netlify Identity and Netlify Database. Decisions and Q&A: `INSTRUCTIONS.md`. Plan: `tasks/todo.md`.

- **Rudiment UI**: read `node_modules/rudiment-ui/dist/llms.txt` (conventions) and `llms-full.txt` (props), or use the `rudiment-ui` MCP server in `.mcp.json`. Use `onPress`, value-based `onChange`, Iconify icon names. After adding an icon name, run `npx rudiment-ui-icons app components lib --out app/rudiment-icons.json`.
- **Styling**: Rudiment's CSS is in the `rudiment` cascade layer (`app/globals.css`), so Tailwind utilities win over it. Theme with tokens in `app/theme.css` first. Type presets are `preset-1`…`preset-9` (not `text-*`, which tailwind-merge would drop next to a color class). Anything built outside Rudiment goes in `docs/custom-ui.md`.
- **Auth**: `@netlify/identity`. Mutations in the browser, `getUser()` on the server (`lib/session.ts`). After a login or logout, use `hardNavigate()` (a full page load) so the server sees the cookie.
- **Data**: `lib/db.ts` (raw SQL via `@netlify/database`). Every query is scoped by `user_id`. Schema changes = a new file in `netlify/database/migrations/`; never edit an applied one.
- **Dates**: a check-in belongs to the browser's calendar day. The time zone is in the `mt-tz` cookie; `lib/insights.ts` has the date and average logic.
- **Local dev**: `netlify dev` (port 8888), then `netlify database migrations apply`. Identity is not proxied locally, so test signed-in flows on a deploy.
- Package manager: pnpm.
