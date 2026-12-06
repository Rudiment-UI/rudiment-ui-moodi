import 'server-only'
import { getDatabase } from '@netlify/database'
import type { MoodValue, SleepLevel } from './moods'
import type { MoodEntry, MoodEntryInput, Profile } from './types'

const db = () => getDatabase()

type EntryRow = {
  id: string
  entry_date: Date | string
  mood: number
  feelings: string[] | null
  journal: string
  sleep: number
}

/** `date` columns can come back as a Date at UTC midnight or as a string; keep the calendar day. */
const isoDay = (value: Date | string) =>
  typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10)

const toEntry = (row: EntryRow): MoodEntry => ({
  id: row.id,
  date: isoDay(row.entry_date),
  mood: row.mood as MoodValue,
  feelings: row.feelings ?? [],
  journal: row.journal,
  sleep: row.sleep as SleepLevel,
})

/** Most recent first. */
export async function listEntries(userId: string, limit = 60): Promise<MoodEntry[]> {
  const rows = await db().sql<EntryRow>`
    SELECT id, entry_date, mood, feelings, journal, sleep
    FROM mood_entries WHERE user_id = ${userId}
    ORDER BY entry_date DESC
    LIMIT ${limit}`
  return rows.map(toEntry)
}

/** Inserts the day's entry. Returns null if that day already has one. */
export async function createEntry(userId: string, input: MoodEntryInput): Promise<MoodEntry | null> {
  const [row] = await db().sql<EntryRow>`
    INSERT INTO mood_entries (user_id, entry_date, mood, feelings, journal, sleep)
    VALUES (${userId}, ${input.date}, ${input.mood}, ${input.feelings}, ${input.journal}, ${input.sleep})
    ON CONFLICT (user_id, entry_date) DO NOTHING
    RETURNING id, entry_date, mood, feelings, journal, sleep`
  return row ? toEntry(row) : null
}

type ProfileRow = { name: string; has_avatar: boolean; updated_at: Date | string }

export async function getProfile(userId: string): Promise<Profile | null> {
  const [row] = await db().sql<ProfileRow>`
    SELECT name, avatar_data IS NOT NULL AS has_avatar, updated_at
    FROM profiles WHERE user_id = ${userId}`
  if (!row) return null
  const version = new Date(row.updated_at).getTime()
  return { name: row.name, avatarUrl: row.has_avatar ? `/avatar?v=${version}` : null }
}

export type AvatarUpload = { type: string; base64: string }

/** Saves the name, and the picture when one is given (an existing picture is kept otherwise). */
export async function saveProfile(userId: string, name: string, avatar: AvatarUpload | null): Promise<void> {
  if (avatar) {
    await db().sql`
      INSERT INTO profiles (user_id, name, avatar_type, avatar_data)
      VALUES (${userId}, ${name}, ${avatar.type}, ${avatar.base64})
      ON CONFLICT (user_id) DO UPDATE
        SET name = EXCLUDED.name, avatar_type = EXCLUDED.avatar_type,
            avatar_data = EXCLUDED.avatar_data, updated_at = now()`
  } else {
    await db().sql`
      INSERT INTO profiles (user_id, name) VALUES (${userId}, ${name})
      ON CONFLICT (user_id) DO UPDATE SET name = EXCLUDED.name, updated_at = now()`
  }
}

export async function getAvatar(userId: string): Promise<{ type: string; data: Buffer } | null> {
  const [row] = await db().sql<{ avatar_type: string | null; avatar_data: string | null }>`
    SELECT avatar_type, avatar_data FROM profiles WHERE user_id = ${userId}`
  if (!row?.avatar_type || !row.avatar_data) return null
  return { type: row.avatar_type, data: Buffer.from(row.avatar_data, 'base64') }
}
