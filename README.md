# Mood tracker · built with Rudiment UI

A mood and sleep tracker built to test [Rudiment UI](https://rudiment-ui.netlify.app) on a real product design. You log one check-in a day: your mood, up to three feelings, a short reflection, and how long you slept. The app shows averages and a trends chart from those check-ins. Claude Code built it from a Figma file, using Rudiment's components, its MCP server, and its `llms.txt` docs. The gaps it found feed the next Rudiment UI releases.

- **Live app:** https://rudi-ui-moodi.netlify.app
- **Rudiment UI project write-up:** [joshuabriley.com/projects/rudiment-ui](https://joshuabriley.com/projects/rudiment-ui/)

## Thanks to Frontend Mentor

The design comes from the [Mood tracking app challenge](https://www.frontendmentor.io/challenges/mood-tracking-app-E2XeKhDF0B) on [Frontend Mentor](https://www.frontendmentor.io). Thank you to the Frontend Mentor team. Their premium challenges ship a complete Figma file with a design system, components, and desktop, tablet, and mobile layouts, including the error and empty states. That makes them a good test of a component library against a design it was not drawn for.

## Purpose

Rudiment UI is my accessible React component library, built on React Aria. Storybook shows each component on its own. A real product shows what is missing once the components have to work together. This project is the third of these tests, after a notes app and a currency converter, and it asks the same questions:

- Can an AI agent build a production app with Rudiment, using only the package's own docs and MCP server?
- How much of a third-party design can the components and theme tokens produce?
- Which components, props, or fixes does Rudiment need next?

Each workaround in this app is a candidate for a Rudiment feature. The full list is in [`docs/custom-ui.md`](docs/custom-ui.md).

## Features

- Email and password sign-up with email confirmation, login, and password reset
- Onboarding with a name and a profile picture (PNG or JPEG, up to 250KB)
- A four-step "Log your mood" dialog: mood, feelings (up to three), a reflection of up to 150 characters, and hours of sleep, with an error state for each step
- Today's mood with a quote, today's sleep, and the reflection with its tags
- Average mood and sleep over the last 5 check-ins, compared with the 5 before
- A mood and sleep trends chart with a detail card on hover or keyboard focus
- Empty and "keep tracking" states for new users
- Profile menu and a settings dialog to change your name and picture
- Light, dark, and system color themes, and desktop, tablet, and mobile layouts

## Stack

- **UI:** Rudiment UI `0.13.0` (pinned while it's pre-1.0), themed by overriding its `--rudi-*` tokens in `app/theme.css`
- **Framework:** Next.js 16 App Router (Cache Components) and Tailwind CSS v4
- **Auth:** Netlify Identity (`@netlify/identity`)
- **Data:** Netlify Database (managed Postgres) via `@netlify/database`, with migrations in `netlify/database/migrations`
- **Hosting:** Netlify

## How Claude built it

Claude Code built the app in one working session on December 5, 2026.

1. **Read the design.** Claude used the Figma MCP server to read the variables, the mood emoji and logo, and screenshots of every screen at 1440, 768, and 375 pixels, plus the hover, focus, and error states. It wrote the result to [`docs/figma-spec.md`](docs/figma-spec.md).
2. **Reuse what worked.** Two earlier Rudiment test apps had already solved Identity auth, the database layer, the CSS layering, and the branded social images. Claude reused that setup instead of rediscovering it.
3. **Turn the tokens into a theme.** The Figma colors, type presets, radii, and Reddit Sans became overrides of Rudiment's tokens. No Rudiment component was forked.
4. **Map each part of the design to a component.** Claude looked up props through the Rudiment MCP server and wrote custom markup only where no component fit.
5. **Check it in a browser.** Claude ran type checks, lint, and a production build. It then checked the dashboard in Chrome at desktop and mobile widths with sample data, and fixed what it found.
6. **Deploy.** Claude created this repo and the Netlify project, and deployed. The database is provisioned on the first deploy.

Questions and decisions from the build are recorded in [`INSTRUCTIONS.md`](INSTRUCTIONS.md). The plan and review are in [`tasks/todo.md`](tasks/todo.md).

## Decisions Claude made

- **One check-in per calendar day, in your time zone.** The browser stores its time zone in a cookie, so the server knows when "today" starts. A database constraint stops a second check-in for the same day.
- **Averages compare rounded values.** The last 5 check-ins are averaged and rounded to the nearest mood or sleep range, then compared with the 5 before. With 5 to 9 check-ins there is nothing to compare yet, so the card says "Based on your last 5 check-ins".
- **The chart always shows 11 slots.** With fewer than 11 check-ins, the days before the first one fill the left side as empty slots, as in the design's "few logs" frame. Long month names are shortened ("Nov") so they fit the 40px columns.
- **Profile pictures live in the database.** A 250KB image is small enough to store in Postgres. It is served from `/avatar` with a version in the URL so the browser can cache it.
- **Mood quotes were written for this app.** One is picked per mood and day, so it doesn't change on reload.
- **Dark mode was added.** The design is light only. The settings dialog has a Light, Dark, or System choice, built from the same palette.
- **Type presets are named `preset-*`.** Rudiment merges `className` with tailwind-merge, which dropped `text-preset-1` when it sat next to `text-ink`. Claude found this in the browser check and renamed the utilities.
- **The Figma emoji were flipped.** The exported SVGs drew the faces upside down. Claude rotated them in the files.
- **Branding.** The favicon, Apple icon, manifest, and Open Graph and Twitter cards use the Rudiment UI mark and the style of its social card.

## Where Claude left Rudiment, and why

Claude used a Rudiment component wherever one matched the design. Where none could, it used Tailwind and plain HTML, or put extra CSS on a Rudiment component and kept its behavior. [`docs/custom-ui.md`](docs/custom-ui.md) has the full table.

| Feature | What Claude did | What Rudiment is missing |
|---|---|---|
| Trends chart | Plain elements: pill bars colored by mood, capped with an emoji, y-axis labelled with sleep ranges | Per-bar colors, custom bar shapes, and category labels on the y-axis in `RudiBarChart` |
| Chart detail card | A positioned card shown on hover and focus, closed with Escape | A popover for rich content that opens on hover and focus (`RudiTooltip` is for short text) |
| Step progress | Four segments in a list with `aria-current="step"` | A segmented progress indicator |
| Mood and sleep options | CSS tiles on `RudiRadioGroup` | A tile or card variant for radios |
| Feeling tags | CSS chips on `RudiCheckboxGroup` | A chip or toggle variant for checkboxes |
| Character counter | The textarea's `description`, updated as you type | A built-in counter for `maxLength` |
| Picture upload | A hidden file input opened by a `RudiButton` | A file picker |
| Menu header | A disabled `RudiMenuItem` styled as text | A non-interactive header slot in `RudiMenu` |
| Average cards | Colored panels with decorative arcs | A filled variant of `RudiStatCard` |
| Dialog gradient | `background-image` on `.rudi-dialog` | The dialog token only takes a color |

## Benefits

### Time

The build went from an empty folder to a deployed app with auth, a database, and every Figma screen in one session. Rudiment provided the dialog, radio groups, checkbox groups, form fields, menu, avatar, buttons, links, alerts, and toasts, with their states and behavior already built. Claude's work went into the product: the check-in rules, averages, chart, and data. The MCP server and `llms.txt` gave exact props and conventions (`onPress`, value-based `onChange`, required `label` props), so there was no guessing at the API. Reusing the setup from the two earlier Rudiment apps removed most of the auth and deployment work.

### Accessibility

Rudiment's interactive components use React Aria. The log-mood dialog traps and restores focus. The mood and sleep pickers are real radio groups with arrow-key navigation, and the feelings are a real checkbox group. Every field has a label, and errors are announced. The custom pieces follow the same standard:

- Each step's heading is the group's own label, so the radios, checkboxes, or textarea have that heading as their accessible name.
- Each chart bar is a button whose accessible name is the whole check-in, so keyboard and screen reader users get the same detail as the hover card. Empty days are announced as "no check-in".
- The progress bar marks the current step with `aria-current="step"` and has a text alternative.
- The chart scrolls on small screens instead of shrinking the bars, and the detail card closes with Escape.
- The upload button is described by the size and format hint, and upload errors are announced.

### Feedback for Rudiment UI

The table above is the to-do list this app produced: chart customization, a rich hover popover, segmented progress, tile and chip variants for radios and checkboxes, a textarea counter, a file picker, a menu header, and a gradient-capable dialog background. The tailwind-merge conflict with custom `text-*` utilities is worth documenting too. Each item has a working implementation in this repo to compare against.

## Development

```bash
pnpm install
netlify dev                               # http://localhost:8888, starts a local Postgres
netlify database migrations apply         # once, and after adding a migration
```

`netlify dev` doesn't proxy Identity, so signed-in screens need a deploy (preview or production).

## Checks

```bash
pnpm lint && npx tsc --noEmit && pnpm build
```
