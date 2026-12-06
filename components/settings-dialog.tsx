'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { RudiDialog, RudiDivider, RudiRadio, RudiRadioGroup, RudiText, rudiToast } from 'rudiment-ui'
import { applyTheme, readStoredTheme } from '@/lib/theme'
import type { ColorTheme, Profile } from '@/lib/types'
import { ProfileForm } from './profile-form'

type Props = { isOpen: boolean; onClose: () => void; profile: Profile }

export function SettingsDialog({ isOpen, onClose, profile }: Props) {
  const router = useRouter()
  return (
    <RudiDialog isOpen={isOpen} onClose={onClose} title="Update your profile">
      {isOpen && (
        <div className="flex flex-col">
          <RudiText noMargin className="mb-6 preset-6 font-normal text-ink-2">
            Personalize your account with your name and photo.
          </RudiText>
          <ProfileForm
            initialName={profile.name}
            initialAvatarUrl={profile.avatarUrl}
            submitLabel="Save changes"
            onSaved={() => {
              rudiToast.success('Profile updated')
              onClose()
              router.refresh()
            }}
          />
          <RudiDivider spacing="lg" />
          <ThemePicker />
        </div>
      )}
    </RudiDialog>
  )
}

/** Not in the design (it is light only): a device-level color theme, applied right away. */
function ThemePicker() {
  const [theme, setTheme] = useState<ColorTheme>(readStoredTheme)
  return (
    <RudiRadioGroup
      label="Color theme"
      description="Applies right away on this device."
      orientation="horizontal"
      value={theme}
      onChange={(value) => {
        const next = value as ColorTheme
        setTheme(next)
        applyTheme(next)
      }}
    >
      <RudiRadio value="light">Light</RudiRadio>
      <RudiRadio value="dark">Dark</RudiRadio>
      <RudiRadio value="system">System</RudiRadio>
    </RudiRadioGroup>
  )
}
