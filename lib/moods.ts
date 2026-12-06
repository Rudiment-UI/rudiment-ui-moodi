/** Mood scale, sleep buckets, feeling tags and quotes for the mood tracker. */

export const MOODS = [
  { value: 2, key: 'very-happy', label: 'Very Happy', color: 'var(--mt-amber-300)' },
  { value: 1, key: 'happy', label: 'Happy', color: 'var(--mt-green-300)' },
  { value: 0, key: 'neutral', label: 'Neutral', color: 'var(--mt-blue-300)' },
  { value: -1, key: 'sad', label: 'Sad', color: 'var(--mt-indigo-200)' },
  { value: -2, key: 'very-sad', label: 'Very Sad', color: 'var(--mt-red-300)' },
] as const

export type MoodValue = (typeof MOODS)[number]['value']
export type Mood = (typeof MOODS)[number]

export function moodFor(value: number): Mood {
  const clamped = Math.max(-2, Math.min(2, Math.round(value)))
  return MOODS.find((m) => m.value === clamped)!
}

export const isMoodValue = (v: unknown): v is MoodValue => MOODS.some((m) => m.value === v)

/** Colored face for cards and pickers; white face for the chart bars. */
export const moodImage = (mood: Mood, variant: 'color' | 'white' = 'color') =>
  `/moods/${mood.key}${variant === 'white' ? '-white' : ''}.svg`

/** Sleep buckets, longest first as in the design. `hours` is the value stored and averaged. */
export const SLEEP = [
  { level: 4, label: '9+ hours', short: '9+', hours: 9 },
  { level: 3, label: '7-8 hours', short: '7-8', hours: 7.5 },
  { level: 2, label: '5-6 hours', short: '5-6', hours: 5.5 },
  { level: 1, label: '3-4 hours', short: '3-4', hours: 3.5 },
  { level: 0, label: '0-2 hours', short: '0-2', hours: 1 },
] as const

export type Sleep = (typeof SLEEP)[number]
export type SleepLevel = Sleep['level']

export function sleepFor(level: number): Sleep {
  const clamped = Math.max(0, Math.min(4, Math.round(level)))
  return SLEEP.find((s) => s.level === clamped)!
}

export const isSleepLevel = (v: unknown): v is SleepLevel => SLEEP.some((s) => s.level === v)

export const FEELINGS = [
  'Joyful',
  'Down',
  'Anxious',
  'Calm',
  'Excited',
  'Frustrated',
  'Lonely',
  'Grateful',
  'Overwhelmed',
  'Motivated',
  'Irritable',
  'Peaceful',
  'Tired',
  'Hopeful',
  'Confident',
  'Stressed',
  'Content',
  'Disappointed',
  'Optimistic',
  'Restless',
] as const

export const MAX_FEELINGS = 3
export const MAX_JOURNAL = 150

/** Short quotes per mood, written for this app. One is picked per day so it stays put on reload. */
const QUOTES: Record<Mood['key'], string[]> = {
  'very-happy': [
    'When your heart is full, share your light with the world.',
    'Joy grows when you give it away.',
    'Hold on to this feeling. You earned it.',
  ],
  happy: [
    'Small wins add up to good days.',
    'Notice what went right today and do more of it.',
    'A steady smile is its own kind of strength.',
  ],
  neutral: [
    'A calm day is a good place to start from.',
    'Not every day needs to be big to matter.',
    'Steady is a direction too.',
  ],
  sad: [
    'It’s okay to slow down. Rest is part of the path.',
    'Be as kind to yourself as you would be to a friend.',
    'Heavy days pass. You don’t have to carry this one alone.',
  ],
  'very-sad': [
    'You are allowed to have hard days. Reach out to someone you trust.',
    'One breath, one step. That’s enough for now.',
    'This feeling is real, and it is not forever.',
  ],
}

export function quoteFor(mood: Mood, isoDate: string): string {
  const list = QUOTES[mood.key]
  const seed = [...isoDate].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  return list[seed % list.length]
}
