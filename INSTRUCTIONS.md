# Instructions

Create a new next.js app using the rudiment ui framework. The instructions for setup are here: https://rudiment-ui.netlify.app/?path=/docs/getting-started-installation-next-js--docs

MCP details: https://rudiment-ui.netlify.app/?path=/docs/getting-started-ai-mcp-server--docs
LLMs.txt: https://rudiment-ui.netlify.app/?path=/docs/getting-started-ai-llms-txt--docs

The design is the Frontend Mentor mood tracking app challenge (Figma file supplied by the owner; link removed).

The Figma link contains the design system, the prototype, the components, and the project design files. It covers dark mode and light mode.

Use Rudiment UI components wherever possible. Certain features may fall outside the scope of Rudiment UI and it is ok to use Tailwind and standard HTML to create the missing design elements. When that is necessary, document the feature and a markdown file that explains what and why.

This project will be hosted on Netlify.

- I dave a payment method tied to the account
- Account name: Joshua Briley's team
- Project name will be: rudi-ui-moodi
- Use the Netlify Database: https://docs.netlify.com/build/data-and-storage/netlify-database/
- Use Netlify Identity for auth related features: https://docs.netlify.com/manage/security/secure-access-to-sites/identity/overview/

Code will live on Github but will be public.

### Additional instructions (added 2026-12-05)

- The project needs Rudiment UI branded Open Graph and social tags, the images they point to, and a favicon.

- username: somecallmejosh.
- Repo name: rudiment-ui-moodi

- CLI access is available, and authorized for Netlify and Github

---

## Follow-up questions and answers

These are recorded so future projects can reuse the decisions.

| #   | Question                                                                                                                                     | Answer                                                                                                                                                                                                               |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Package manager: pnpm or npm?                                                                                                                | **pnpm**                                                                                                                                                                                                             |
| 2   | May Claude create the private GitHub repo, push, create the Netlify project, provision the database, and deploy without asking at each step? | **Yes, do all of it.**                                                                                                                                                                                               |
| 3   | Build everything in Figma, or a core MVP first?                                                                                              | **Everything in Figma**: auth, notes CRUD, tags, archive, search, settings (color theme, font theme, change password), all breakpoints, light and dark.                                                              |
| 4   | Commit to `main`, or use feature branches and PRs?                                                                                           | **Commit to `main`** for this solo private repo.                                                                                                                                                                     |
| 5   | Enable Netlify Identity (dashboard only) and the Google provider?                                                                            | **Done by the user**, with Google enabled.                                                                                                                                                                           |
| 6   | Must new users confirm their email before logging in, or autoconfirm?                                                                        | **Require email confirmation** (Netlify's default).                                                                                                                                                                  |
| 7   | What should "Rudiment UI branded" OG/social images and favicon look like?                                                                    | No question asked: the user maintains Rudiment UI. Claude reused the official mark (`favicon.svg` from rudiment-ui.netlify.app) and matched the style of its social card (dark grid, "R." lockup, red point accent). |
| 8   | How should signed-in flows be tested, given Claude can't enter passwords on a live site?                                                     | **The user signs up, confirms, and logs in** in Claude's Chrome window; Claude tests from there.                                                                                                                     |
| 9   | Identity's settings reported Google disabled. Keep the Google button?                                                                        | **Keep it.** The user enabled Google; Identity settings now report `google: true`.                                                                                                                                   |
| 10  | Continuous deploys from GitHub: link in the UI, or keep CLI deploys?                                                                         | **The user linked the repo in the Netlify UI.** Pushes to `main` deploy automatically.                                                                                                                               |

### Notes for this project (2026-12-05)

The instructions and Q&A above were carried over from the notes project (`rudi-notes`). Claude applied them to this build as follows:

- **App type.** The text named the "note-taking" challenge, but the Figma file and project name are the mood tracker, so Claude built the mood tracker. Q&A row 3 is about the notes app's features; this build covers every screen in the mood tracking file.
- **Repo visibility.** The main instructions say public, so `somecallmejosh/rudiment-ui-moodi` is public. (Row 2 said private for the notes project.)
- **Identity, Google and Git linking (rows 5, 9, 10).** These were done for the notes site. This is a new Netlify project, so Identity has to be enabled in its dashboard again. The mood tracker design has no Google sign-in, so none was added.
- **Dark mode.** The Figma file is light only. Claude added a Light / Dark / System choice in the settings dialog, built from the same palette.

### Findings that shaped the setup (2026-12-05)

- Rudiment UI needs no Next.js config. Import `rudiment-ui/styles` once in `app/layout.tsx`. It's pre-1.0, so pin the version.
- The Rudiment MCP server ships in the package: `claude mcp add --scope project rudiment-ui -- npx --no rudiment-ui-mcp`.
- Netlify Database is managed Postgres: the `@netlify/database` package, the `NETLIFY_DB_URL` env var, and migrations in `netlify/database/migrations`, which run on each deploy. It requires a credit-based plan.
- Netlify Identity is **not** deprecated; the deprecation was reversed in February 2026. Use `@netlify/identity`. Identity can only be enabled in the Netlify dashboard, so a person has to click **Enable Identity**.

Write a README.md that explains the purpose of this project: How it was
used to help the continued development of Rudiment UI. Remove the link from
the Figma file. Give a shout out to Frontend Mentor. Link to the public
project challenge on their website that coincides with this. Link back to
the projects/rudiment-ui page on my public portfolio. Discuss the benefits:
time savings, accessibility, how claude built the project from the Figma
file, what decisions it made in the process, and when it chose to stray
from the Rudiment UI components/features.
