'use server'

import { revalidatePath } from 'next/cache'
import { requireUser } from '@/lib/auth'
import * as db from '@/lib/db'
import { addDays } from '@/lib/insights'
import { FEELINGS, MAX_FEELINGS, MAX_JOURNAL, isMoodValue, isSleepLevel } from '@/lib/moods'
import { AVATAR_MAX_BYTES, AVATAR_TYPES, avatarError, nameError } from '@/lib/validation'
import type { MoodEntry, MoodEntryInput } from '@/lib/types'

export type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string }

async function run<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await fn() }
  } catch (error) {
    console.error(error)
    return { ok: false, error: error instanceof Error ? error.message : 'Something went wrong.' }
  }
}

/** Saves the name and, when a file is attached, the profile picture. */
export async function saveProfileAction(form: FormData): Promise<ActionResult> {
  return run(async () => {
    const user = await requireUser()
    const name = String(form.get('name') ?? '').trim()
    const invalidName = nameError(name)
    if (invalidName) throw new Error(invalidName)

    const file = form.get('avatar')
    let avatar: db.AvatarUpload | null = null
    if (file instanceof File && file.size > 0) {
      const invalidFile = avatarError(file)
      if (invalidFile) throw new Error(invalidFile)
      const bytes = Buffer.from(await file.arrayBuffer())
      if (bytes.byteLength > AVATAR_MAX_BYTES || !AVATAR_TYPES.includes(file.type)) {
        throw new Error('Unsupported file. Please upload a PNG or JPEG under 250KB.')
      }
      avatar = { type: file.type, base64: bytes.toString('base64') }
    }

    await db.saveProfile(user.id, name, avatar)
    revalidatePath('/', 'layout')
    return undefined
  })
}

/** Logs the mood for the user's local "today" (sent by the browser, checked against the server clock). */
export async function logMoodAction(input: MoodEntryInput): Promise<ActionResult<MoodEntry>> {
  return run(async () => {
    const user = await requireUser()

    const utcToday = new Date().toISOString().slice(0, 10)
    const validDay =
      /^\d{4}-\d{2}-\d{2}$/.test(input.date) &&
      input.date >= addDays(utcToday, -1) &&
      input.date <= addDays(utcToday, 1)
    if (!validDay) throw new Error('That date is not today. Refresh the page and try again.')
    if (!isMoodValue(input.mood)) throw new Error('Please select a mood.')
    if (!isSleepLevel(input.sleep)) throw new Error('Please select how long you slept.')

    const feelings = [...new Set(input.feelings)].filter((f) => (FEELINGS as readonly string[]).includes(f))
    if (feelings.length > MAX_FEELINGS) throw new Error(`You can only select a maximum of ${MAX_FEELINGS} tags.`)
    const journal = input.journal.trim()
    if (!journal) throw new Error('Please write a few words about your day.')
    if (journal.length > MAX_JOURNAL) throw new Error(`Keep it to ${MAX_JOURNAL} characters.`)

    const entry = await db.createEntry(user.id, { ...input, feelings, journal })
    if (!entry) throw new Error('You’ve already logged your mood today.')
    revalidatePath('/')
    return entry
  })
}
