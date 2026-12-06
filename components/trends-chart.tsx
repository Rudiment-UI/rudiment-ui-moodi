'use client'

import { useEffect, useRef, useState } from 'react'
import { RudiIcon } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { axisDate, type ChartSlot } from '@/lib/insights'
import { SLEEP, moodFor, moodImage, sleepFor } from '@/lib/moods'
import type { MoodEntry } from '@/lib/types'

/** Distance from the plot's baseline to a sleep level's grid line; a bar's top sits on its line. */
const lineY = (level: number) => 52 + level * 53
const PLOT_HEIGHT = lineY(4) + 16

function describe(entry: MoodEntry) {
  const { month, day } = axisDate(entry.date)
  const parts = [`${month} ${Number(day)}`, moodFor(entry.mood).label, `${sleepFor(entry.sleep).label} of sleep`]
  if (entry.journal) parts.push(`Reflection: ${entry.journal}`)
  if (entry.feelings.length) parts.push(`Tags: ${entry.feelings.join(', ')}`)
  return parts.join('. ')
}

/**
 * Bars for sleep, colored and capped by mood. Built from plain elements: RudiBarChart can't draw
 * pill bars with a per-bar color and an emoji cap, or category labels on the y-axis
 * (see docs/custom-ui.md). Each bar is a button whose accessible name holds the whole check-in;
 * the hover/focus card repeats it visually.
 */
export function TrendsChart({ slots }: { slots: ChartSlot[] }) {
  const scroller = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)

  // Newest check-ins are on the right; start there when the chart scrolls on small screens.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section className="mt-card flex min-w-0 flex-col gap-8 px-4 py-5 md:p-8 md:pe-6" aria-labelledby="trends-title">
      <h2 id="trends-title" className="m-0 preset-3 text-ink">
        Mood and sleep trends
      </h2>

      <div className="flex gap-4">
        <ul className="relative m-0 w-[68px] shrink-0 list-none p-0" style={{ height: PLOT_HEIGHT }} aria-hidden="true">
          {SLEEP.map((s) => (
            <li
              key={s.level}
              className="absolute left-0 flex items-center gap-1.5 preset-9 whitespace-nowrap text-ink-2"
              style={{ bottom: lineY(s.level) - 6 }}
            >
              <RudiIcon icon={ICONS.zzz} size={10} />
              {s.label}
            </li>
          ))}
        </ul>

        <div ref={scroller} className="mt-chart-scroll -mb-2 min-w-0 flex-1 overflow-x-auto pb-2">
          <div className="relative min-w-[560px]">
            <div className="relative" style={{ height: PLOT_HEIGHT }}>
              {SLEEP.map((s) => (
                <div key={s.level} className="absolute inset-x-0 h-px bg-grid" style={{ bottom: lineY(s.level) }} />
              ))}
              <ol className="absolute inset-0 m-0 flex list-none items-end justify-between p-0" aria-label="Recent check-ins">
                {slots.map((slot, i) => (
                  <li key={slot.date} className="relative flex h-full w-10 items-end justify-center">
                    {slot.entry ? (
                      <Bar
                        entry={slot.entry}
                        isActive={active === i}
                        flip={i >= slots.length / 2}
                        onShow={() => setActive(i)}
                        onHide={() => setActive((a) => (a === i ? null : a))}
                      />
                    ) : (
                      <span className="sr-only">{`${axisDate(slot.date).month} ${Number(axisDate(slot.date).day)}: no check-in`}</span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-3 flex justify-between" aria-hidden="true">
              {slots.map((slot) => {
                const { month, day } = axisDate(slot.date)
                return (
                  <div key={slot.date} className="flex w-10 flex-col items-center gap-1.5">
                    <span className="preset-9 text-ink-2">{month}</span>
                    <span className="preset-8 text-ink">{day}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

type BarProps = { entry: MoodEntry; isActive: boolean; flip: boolean; onShow: () => void; onHide: () => void }

function Bar({ entry, isActive, flip, onShow, onHide }: BarProps) {
  const mood = moodFor(entry.mood)
  const sleep = sleepFor(entry.sleep)
  const height = lineY(sleep.level)

  return (
    <div className="contents" onMouseEnter={onShow} onMouseLeave={onHide}>
      <button
        type="button"
        aria-label={describe(entry)}
        onFocus={onShow}
        onBlur={onHide}
        className="flex w-10 cursor-pointer items-start justify-center rounded-full border-0 p-[5px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand"
        style={{ height, background: mood.color }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative face */}
        <img src={moodImage(mood, 'white')} alt="" width={30} height={30} />
      </button>
      {isActive && (
        <div
          aria-hidden="true"
          className={`absolute top-0 z-10 flex w-[175px] flex-col gap-3 rounded-[10px] border border-card-line bg-card p-3 shadow-mt ${
            flip ? 'right-full mr-2' : 'left-full ml-2'
          }`}
        >
          <Detail label="Mood">
            <span className="flex items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative face */}
              <img src={moodImage(mood)} alt="" width={16} height={16} />
              {mood.label}
            </span>
          </Detail>
          <Detail label="Sleep">{sleep.label}</Detail>
          {entry.journal && <Detail label="Reflection" small>{entry.journal}</Detail>}
          {entry.feelings.length > 0 && <Detail label="Tags" small>{entry.feelings.join(', ')}</Detail>}
        </div>
      )}
    </div>
  )
}

function Detail({ label, small = false, children }: { label: string; small?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="preset-8 font-medium text-ink-2">{label}</span>
      <span className={small ? 'preset-9 text-ink' : 'preset-7 text-ink'}>{children}</span>
    </div>
  )
}
