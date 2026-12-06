import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { getUser } from '@netlify/identity'
import { getProfile } from './db'
import type { Profile, SessionUser } from './types'

export const TZ_COOKIE = 'mt-tz'

export type Session =
  | { status: 'signed-out'; canRefresh: boolean }
  | { status: 'signed-in'; user: SessionUser; profile: Profile | null; timeZone: string | undefined }

/** The signed-in user and their profile, read once per request. */
export const getSession = cache(async (): Promise<Session> => {
  const [user, cookieStore] = await Promise.all([getUser(), cookies()])
  if (!user) return { status: 'signed-out', canRefresh: cookieStore.has('nf_refresh') }
  const profile = await getProfile(user.id)
  return {
    status: 'signed-in',
    user: { id: user.id, email: user.email ?? '' },
    profile,
    timeZone: cookieStore.get(TZ_COOKIE)?.value,
  }
})
