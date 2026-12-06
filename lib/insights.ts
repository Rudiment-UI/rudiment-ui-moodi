import { moodFor, sleepFor, type Mood, type Sleep } from './moods'
import type { MoodEntry } from './types'

export const WINDOW = 5
export const CHART_SLOTS = 11

/** `YYYY-MM-DD` for "today" in an IANA time zone (falls back to UTC for an unknown zone). */
export function todayIn(timeZone: string | undefined): string {
  const opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: '2-digit', day: '2-digit' }
  let parts: Intl.DateTimeFormatPart[]
  try {
    parts = new Intl.DateTimeFormat('en-CA', { ...opts, timeZone: timeZone || 'UTC' }).formatToParts(new Date())
  } catch {
    parts = new Intl.DateTimeFormat('en-CA', { ...opts, timeZone: 'UTC' }).formatToParts(new Date())
  }
  const get = (type: string) => parts.find((p) => p.type === type)!.value
  return `${get('year')}-${get('month')}-${get('day')}`
}

const asUtc = (iso: string) => new Date(`${iso}T00:00:00Z`)

export function addDays(iso: string, days: number): string {
  const d = asUtc(iso)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

function ordinal(n: number) {
  const tens = n % 100
  if (tens >= 11 && tens <= 13) return `${n}th`
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`
}

/** "Wednesday, April 16th, 2025" */
export function longDate(iso: string): string {
  const d = asUtc(iso)
  const weekday = d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })
  const month = d.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })
  return `${weekday}, ${month} ${ordinal(d.getUTCDate())}, ${d.getUTCFullYear()}`
}

/** { month: "April", day: "02" } for the chart axis. */
export function axisDate(iso: string) {
  const d = asUtc(iso)
  return {
    // Full names as in the design when they fit the 40px column ("April"), short ones otherwise ("Nov").
    month: (() => {
      const long = d.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })
      return long.length <= 5 ? long : d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
    })(),
    day: String(d.getUTCDate()).padStart(2, '0'),
  }
}

export type Trend = 'up' | 'down' | 'same' | 'none'

export type Average<T> = { value: T; trend: Trend } | null

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length

/**
 * Averages over the latest 5 check-ins, compared with the 5 before them.
 * `entries` must be newest first. Null until there are 5 check-ins.
 */
export function averages(entries: MoodEntry[]): { mood: Average<Mood>; sleep: Average<Sleep> } {
  if (entries.length < WINDOW) return { mood: null, sleep: null }
  const latest = entries.slice(0, WINDOW)
  const previous = entries.slice(WINDOW, WINDOW * 2)

  const mood = moodFor(mean(latest.map((e) => e.mood)))
  const sleep = sleepFor(mean(latest.map((e) => e.sleep)))

  const trend = (now: number, before: number | null): Trend =>
    before === null ? 'none' : now > before ? 'up' : now < before ? 'down' : 'same'

  const full = previous.length === WINDOW
  return {
    mood: { value: mood, trend: trend(mood.value, full ? moodFor(mean(previous.map((e) => e.mood))).value : null) },
    sleep: { value: sleep, trend: trend(sleep.level, full ? sleepFor(mean(previous.map((e) => e.sleep))).level : null) },
  }
}

export type ChartSlot = { date: string; entry: MoodEntry | null }

/**
 * The trend chart's x-axis, oldest first: the latest 11 check-ins. With fewer than 11, the
 * days before the first check-in fill the left side as empty slots, so the axis is always full.
 */
export function chartSlots(entries: MoodEntry[], today: string): ChartSlot[] {
  const recent = entries.slice(0, CHART_SLOTS).reverse()
  const slots: ChartSlot[] = recent.map((entry) => ({ date: entry.date, entry }))
  let cursor = recent.length ? addDays(recent[0].date, -1) : today
  while (slots.length < CHART_SLOTS) {
    slots.unshift({ date: cursor, entry: null })
    cursor = addDays(cursor, -1)
  }
  return slots
}
