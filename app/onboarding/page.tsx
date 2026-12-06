import type { Metadata } from 'next'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { AuthHeader, AuthShell } from '@/components/auth-shell'
import { OnboardingForm } from '@/components/onboarding-form'
import { SessionRecovery } from '@/components/session-recovery'
import { getSession } from '@/lib/session'

export const metadata: Metadata = { title: 'Personalize your experience' }

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" aria-busy="true" />}>
      <Onboarding />
    </Suspense>
  )
}

async function Onboarding() {
  const session = await getSession()
  if (session.status === 'signed-out') {
    if (session.canRefresh) return <SessionRecovery />
    redirect('/login')
  }
  if (session.profile) redirect('/')

  return (
    <AuthShell>
      <AuthHeader title="Personalize your experience" subtitle="Add your name and a profile picture to make Mood yours." />
      <OnboardingForm />
    </AuthShell>
  )
}
