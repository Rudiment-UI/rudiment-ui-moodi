'use client'

import { hardNavigate } from '@/lib/navigation'
import { ProfileForm } from './profile-form'

export function OnboardingForm() {
  return <ProfileForm submitLabel="Start Tracking" onSaved={() => hardNavigate('/')} />
}
