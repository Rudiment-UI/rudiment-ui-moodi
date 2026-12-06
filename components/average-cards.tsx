import { RudiIcon } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import type { Average, Trend } from '@/lib/insights'
import { moodImage, type Mood, type Sleep } from '@/lib/moods'

const TREND_TEXT: Record<Trend, string> = {
  up: 'Increase from the previous 5 check-ins',
  down: 'Decrease from the previous 5 check-ins',
  same: 'Same as the previous 5 check-ins',
  none: 'Based on your last 5 check-ins',
}

const TREND_ICON: Record<Trend, string | null> = { up: ICONS.up, down: ICONS.down, same: ICONS.same, none: null }

function TrendLine({ trend, className = '' }: { trend: Trend; className?: string }) {
  const icon = TREND_ICON[trend]
  return (
    <p className={`m-0 flex items-start gap-2 preset-7 ${className}`}>
      {icon && <RudiIcon icon={icon} size={16} className="mt-0.5 shrink-0" />}
      {TREND_TEXT[trend]}
    </p>
  )
}

function Placeholder({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-arcs flex min-h-[150px] flex-col justify-center gap-3 rounded-2xl bg-placeholder px-5 py-6">
      <p className="m-0 preset-4 text-ink">{title}</p>
      <p className="m-0 preset-7 text-ink-2">{text}</p>
    </div>
  )
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="m-0 preset-5 text-ink">
      {children} <span className="preset-7 text-ink-2">(Last 5 check-ins)</span>
    </h2>
  )
}

export function AverageCards({ mood, sleep }: { mood: Average<Mood>; sleep: Average<Sleep> }) {
  return (
    <section className="mt-card flex flex-col gap-6 p-5 md:p-6" aria-label="Averages">
      <div className="flex flex-col gap-3" role="group" aria-labelledby="avg-mood">
        <Heading id="avg-mood">Average Mood</Heading>
        {mood ? (
          <div
            className="mt-arcs flex min-h-[150px] flex-col justify-center gap-3 rounded-2xl px-5 py-6 text-on-mood"
            style={{ background: mood.value.color }}
          >
            <p className="m-0 flex items-center gap-3 preset-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative face */}
              <img src={moodImage(mood.value, 'white')} alt="" width={24} height={24} />
              {mood.value.label}
            </p>
            <TrendLine trend={mood.trend} />
          </div>
        ) : (
          <Placeholder title="Keep tracking!" text="Log 5 check-ins to see your average mood." />
        )}
      </div>

      <div className="flex flex-col gap-3" role="group" aria-labelledby="avg-sleep">
        <Heading id="avg-sleep">Average Sleep</Heading>
        {sleep ? (
          <div className="mt-arcs flex min-h-[150px] flex-col justify-center gap-3 rounded-2xl bg-brand px-5 py-6 text-white">
            <p className="m-0 flex items-center gap-3 preset-4">
              <RudiIcon icon={ICONS.zzz} size={24} />
              {sleep.value.short} Hours
            </p>
            <TrendLine trend={sleep.trend} className="text-white/80" />
          </div>
        ) : (
          <Placeholder title="Not enough data yet!" text="Track 5 nights to view average sleep." />
        )}
      </div>
    </section>
  )
}
