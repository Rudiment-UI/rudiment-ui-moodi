'use client'

import { logout } from '@netlify/identity'
import {
  RudiAvatar,
  RudiButton,
  RudiIcon,
  RudiMenu,
  RudiMenuItem,
  RudiMenuSeparator,
  RudiMenuTrigger,
  rudiToast,
} from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { hardNavigate } from '@/lib/navigation'
import type { Profile, SessionUser } from '@/lib/types'

type Props = { user: SessionUser; profile: Profile; onSettings: () => void }

export function ProfileMenu({ user, profile, onSettings }: Props) {
  async function onAction(key: React.Key) {
    if (key === 'settings') return onSettings()
    if (key === 'logout') {
      try {
        await logout()
      } catch {
        return rudiToast.error('Couldn’t log out. Please try again.')
      }
      hardNavigate('/login')
    }
  }

  return (
    <RudiMenuTrigger>
      <RudiButton variant="ghost" aria-label="Profile menu" className="mt-avatar-button">
        <span className="flex items-center gap-2.5">
          <RudiAvatar src={profile.avatarUrl ?? undefined} name={profile.name} alt="" className="size-10" />
          <RudiIcon icon={ICONS.chevronDown} size={16} className="text-ink" />
        </span>
      </RudiButton>
      <RudiMenu onAction={onAction} className="min-w-[200px]">
        <RudiMenuItem
          id="profile"
          isDisabled
          className="mt-menu-header"
          label={profile.name}
          description={user.email}
          textValue={profile.name}
        />
        <RudiMenuSeparator />
        <RudiMenuItem id="settings" label="Settings" icon={ICONS.settings} />
        <RudiMenuItem id="logout" label="Logout" icon={ICONS.logout} />
      </RudiMenu>
    </RudiMenuTrigger>
  )
}
