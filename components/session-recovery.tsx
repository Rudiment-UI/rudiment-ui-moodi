'use client'

import { useEffect } from 'react'
import { getUser, refreshSession } from '@netlify/identity'
import { RudiText } from 'rudiment-ui'

/**
 * Rendered when the server saw an expired access token but a refresh token is present.
 * The browser refreshes the session (rewriting the nf_jwt cookie) and reloads, so a
 * returning user isn't sent to the login page just because an hour passed.
 */
export function SessionRecovery() {
  useEffect(() => {
    ;(async () => {
      try {
        const user = await getUser()
        const token = user ? await refreshSession() : null
        window.location.replace(token || user ? window.location.href : '/login')
      } catch {
        window.location.replace('/login')
      }
    })()
  }, [])

  return (
    <div className="grid min-h-dvh place-items-center bg-transparent">
      <RudiText>Restoring your session…</RudiText>
    </div>
  )
}
