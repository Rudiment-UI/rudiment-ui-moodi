import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Dashboard } from '@/components/dashboard'
import { SessionRecovery } from '@/components/session-recovery'
import { listEntries } from '@/lib/db'
import { todayIn } from '@/lib/insights'
import { getSession } from '@/lib/session'

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" aria-busy="true" aria-label="Loading your mood tracker" />}>
      <Home />
    </Suspense>
  )
}

async function Home() {
  const session = await getSession()
  if (session.status === 'signed-out') {
    if (session.canRefresh) return <SessionRecovery />
    redirect('/login')
  }
  if (!session.profile) redirect('/onboarding')

  const entries = await listEntries(session.user.id)
  const today = todayIn(session.timeZone)

  return (
    <Dashboard
      user={session.user}
      profile={session.profile}
      entries={entries}
      today={today}
      timeZone={session.timeZone ?? null}
    />
  )
}
