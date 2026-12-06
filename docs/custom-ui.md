# UI built outside Rudiment UI

The app uses Rudiment UI (`rudiment-ui@0.13.0`) wherever a component fits. Rudiment is themed to the Figma design by overriding its `--rudi-*` tokens in `app/theme.css`. The pieces below are Tailwind plus plain HTML, or a Rudiment component with extra CSS (in `@layer components` in `app/globals.css`), because Rudiment has no component or prop that produces the design.

| Feature | Where | What | Why |
|---|---|---|---|
| Mood and sleep trends chart | `components/trends-chart.tsx` | Plain elements: pill-shaped bars colored by mood with an emoji cap, y-axis labels for sleep ranges, horizontal scroll on small screens | `RudiBarChart` (Recharts) can't color each bar separately, cap a bar with an image, or label the y-axis with categories ("5-6 hours"). Each bar is a `button` whose accessible name holds the whole check-in. |
| Chart hover/focus card | `components/trends-chart.tsx` | Absolutely positioned card, shown on hover and focus, closed with Escape, `aria-hidden` | `RudiTooltip` is for short text and is linked with `aria-describedby`. The card holds structured content (mood, sleep, reflection, tags). The bar's label already carries the same text for screen readers. |
| Step progress in "Log your mood" | `components/log-mood-dialog.tsx` | Four segments in an `ol` with `aria-current="step"` | `RudiProgressBar` is one continuous bar; `RudiStepper` shows labelled steps. The design has four unlabeled segments. |
| Mood and sleep options as tiles | `.mt-tiles`, `.mt-tile` on `RudiRadioGroup`/`RudiRadio` | Bordered rows with the emoji on the right | `RudiRadio` renders a plain inline option. The tile look is CSS on top, so keyboard handling and semantics stay Rudiment's. |
| Feeling tags as chips | `.mt-chips`, `.mt-chip` on `RudiCheckboxGroup`/`RudiCheckbox` | Wrapping bordered chips; the "Select up to three tags" line is a child of the group | `RudiCheckbox` has no chip/toggle variant, and the group's `description` renders after the options, not under the heading. |
| Step headings | `.mt-step` | The group's own label (`RudiRadioGroup`, `RudiCheckboxGroup`, `RudiTextarea`) styled as the step heading | Rudiment labels have one size. Using the label as the heading keeps one accessible name instead of a heading plus a hidden label. |
| Character counter | `.mt-counter` on `RudiTextarea` | The live `description` ("12/150"), right-aligned | `RudiTextarea` has no counter option. |
| Image upload | `components/profile-form.tsx` | Hidden `<input type="file">` opened by a secondary `RudiButton`, with a preview in `RudiAvatar` | Rudiment has no file picker or drop zone. |
| Profile menu header | `.mt-menu-header` on a disabled `RudiMenuItem` | The name and email at the top of the menu, styled as normal text | `RudiMenu` has no non-interactive header slot; `RudiMenuSection`'s title is a single line. |
| Average cards | `components/average-cards.tsx`, `.mt-arcs` | Colored panels with the design's decorative arcs | `RudiStatCard` is an outlined card with a number and a change badge. The design uses full-color panels, a mood face and a sentence about the trend. |
| Today's cards | `components/today-cards.tsx`, `.mt-card` | Bordered white panels with a large emoji | `RudiCard` adds header/body/footer padding and dividers the design doesn't have. |
| Dialog background gradient | `.rudi-dialog` in `globals.css` | `background-image` with the design's light gradient | `--rudi-component-dialog-bg` is used as `background-color`, so it can't take a gradient. |
| Mood emoji | `public/moods/*.svg` | The Figma SVGs, rotated upright | The Figma export draws the faces upside down and relies on a transform in the file. |

## Smaller deviations from the design

- **Text presets are named `preset-*`, not `text-preset-*`.** Rudiment merges `className` with tailwind-merge, which treats `text-preset-1` and `text-ink` as two text-color classes and drops the first. The rename avoids the conflict.
- **Profile picture.** The upload control shows the file name after a pick, and the button text changes to "Change".
- **Color theme.** The design is light only. A Light / Dark / System choice was added to the settings dialog; the dark theme uses the same palette.
- **Icons.** The Figma icons are a custom set. The app uses the closest Lucide icons through Iconify, bundled offline in `app/rudiment-icons.json`.
- **Forgot password.** The design has no password reset. The login page links to `/forgot-password`, using the same card layout.
