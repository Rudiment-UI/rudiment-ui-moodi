import type { MoodValue, SleepLevel } from './moods'

export type Profile = {
  name: string
  /** `/avatar?v=…` when the user uploaded a picture, otherwise null. */
  avatarUrl: string | null
}

export type MoodEntry = {
  id: string
  /** Local calendar date the entry is for, `YYYY-MM-DD`. */
  date: string
  mood: MoodValue
  feelings: string[]
  journal: string
  sleep: SleepLevel
}

export type MoodEntryInput = Omit<MoodEntry, 'id'>

export type SessionUser = { id: string; email: string }

export const COLOR_THEMES = ['light', 'dark', 'system'] as const
export type ColorTheme = (typeof COLOR_THEMES)[number]
