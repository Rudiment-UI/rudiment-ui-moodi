import { RudiIcon } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { moodFor, moodImage, quoteFor, sleepFor } from '@/lib/moods'
import type { MoodEntry } from '@/lib/types'

/** Today's check-in: the mood card with its quote, sleep, and the reflection with tags. */
export function TodayCards({ entry }: { entry: MoodEntry }) {
  const mood = moodFor(entry.mood)
  const sleep = sleepFor(entry.sleep)

  return (
    <section aria-label="Today’s check-in" className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[minmax(0,670px)_minmax(0,1fr)] lg:gap-8">
      <article className="mt-card relative flex min-h-[340px] flex-col items-center overflow-hidden p-8 text-center md:items-start md:text-start">
        <h2 className="m-0 flex flex-col">
          <span className="preset-3 text-ink opacity-70">I’m feeling</span>
          <span className="preset-2 text-ink">{mood.label}</span>
        </h2>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG, already the right size */}
        <img
          src={moodImage(mood)}
          alt=""
          width={320}
          height={320}
          className="my-8 size-[200px] md:absolute md:top-12 md:right-10 md:my-0 md:size-[248px] lg:right-10 lg:size-[320px]"
        />
        <figure className="m-0 flex max-w-[260px] flex-col items-center gap-4 md:mt-auto md:items-start">
          <RudiIcon icon={ICONS.quote} size={24} className="text-brand" />
          <blockquote className="m-0 preset-6-italic text-ink">“{quoteFor(mood, entry.date)}”</blockquote>
        </figure>
      </article>

      <div className="flex flex-col gap-5">
        <article className="mt-card flex flex-col gap-4 p-5">
          <h2 className="m-0 flex items-center gap-3 preset-6 font-normal text-ink-2">
            <RudiIcon icon={ICONS.zzz} size={22} />
            Sleep
          </h2>
          <p className="m-0 preset-3 text-ink">{sleep.label}</p>
        </article>
        <article className="mt-card flex flex-1 flex-col gap-4 p-5">
          <h2 className="m-0 flex items-center gap-3 preset-6 font-normal text-ink-2">
            <RudiIcon icon={ICONS.sparkles} size={22} />
            Reflection of the day
          </h2>
          <p className="m-0 min-h-[3.5rem] flex-1 preset-6 font-normal text-ink">{entry.journal}</p>
          {entry.feelings.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap gap-3 p-0" aria-label="Feelings">
              {entry.feelings.map((f) => (
                <li key={f} className="preset-6-italic text-ink-2">
                  #{f}
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>
    </section>
  )
}
