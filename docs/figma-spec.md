# Figma spec: mood tracking app

Read through the Figma MCP server on 2026-12-05. Pages: Overview, Design System, Prototype, Designs. The design is **light only**.

## Tokens

- **Font:** Reddit Sans.
- **Neutral:** 900 `#21214D`, 600 `#57577B`, 300 `#9393B7`, 200 `#CBCDD0`, 0 `#FFFFFF`
- **Blue:** 700 `#2A4CD5`, 600 `#4865DB`, 200 `#C7D3F7`, 100 `#E0E6FA`
- **Red:** 700 `#E60013` (errors)
- **Mood colors:** Very Happy amber-300 `#FFC97C`, Happy green-300 `#89E780`, Neutral blue-300 `#89CAFF`, Sad indigo-200 `#B8B1FF`, Very Sad red-300 `#FF9B99`
- **Page gradient:** `linear-gradient(180deg, #F5F5FF 72.99%, #E0E0FF 100%)`
- **Type presets:** 1 = 52/140% bold −2px · 2 = 40/120% bold · 3 = 32/140% bold · 4 = 24 semibold · 5 = 20 semibold · 6 = 18 medium (and italic) · 7 = 15 regular · 8 = 13 semibold · 9 = 12 regular
- **Radius:** 10, 16, 20, full. **Spacing:** 4–80 on an 8-point scale.

## Screens (each at 1440, 768 and 375)

- **Sign Up, Log In** (with an invalid-email error state)
- **Onboarding:** name and profile picture (max 250KB, PNG or JPEG), "Start Tracking"; error for unsupported files
- **Home, empty:** greeting, date, "Log today's mood", "Keep tracking!" and "Not enough data yet!" placeholders, an empty 11-day chart
- **Home, few logs:** a few bars on the right of the chart, placeholders still shown
- **Home, no check-in today:** averages and chart, plus the "Log today's mood" button
- **Home, mood logged:** today's mood card with a quote, sleep card, reflection card with tags; variants for all five moods
- **Bar popover:** mood, sleep, reflection and tags for one bar
- **Profile dropdown:** name, email, Settings, Logout
- **Settings modal:** "Update your profile" with name, picture and "Save changes"
- **Log Mood, steps 1–4:** mood (radio list with faces), feelings (checkbox chips, max 3), reflection (textarea, 150 characters with a counter), sleep (radio list); each step has an error state

## Behavior inferred from the screens

- One check-in per day. The button is shown until today is logged.
- Averages use the latest 5 check-ins and compare them with the 5 before ("Same as", "Increase from", "Decrease from").
- The chart shows the latest 11 check-ins; on small screens it scrolls horizontally, starting at the newest.
