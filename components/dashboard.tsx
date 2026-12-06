'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { RudiButton, RudiHeading, RudiText } from 'rudiment-ui'
import { averages, chartSlots, longDate } from '@/lib/insights'
import type { MoodEntry, Profile, SessionUser } from '@/lib/types'
import { AverageCards } from './average-cards'
import { LogMoodDialog } from './log-mood-dialog'
import { Logo } from './logo'
import { ProfileMenu } from './profile-menu'
import { SettingsDialog } from './settings-dialog'
import { TodayCards } from './today-cards'
import { TrendsChart } from './trends-chart'

type Props = {
  user: SessionUser
  profile: Profile
  entries: MoodEntry[]
  today: string
  timeZone: string | null
}

const TZ_COOKIE = 'mt-tz'

export function Dashboard({ user, profile, entries, today, timeZone }: Props) {
  const router = useRouter()
  const [logOpen, setLogOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  // "Today" is the browser's calendar day. The server reads the zone from a cookie; set it when it's missing or stale.
  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (zone && zone !== timeZone) {
      document.cookie = `${TZ_COOKIE}=${encodeURIComponent(zone)}; path=/; max-age=31536000; samesite=lax; secure`
      router.refresh()
    }
  }, [timeZone, router])

  const todayEntry = entries[0]?.date === today ? entries[0] : null
  const firstName = profile.name.split(/\s+/)[0]

  return (
    <div className="mx-auto flex max-w-[1202px] flex-col px-4 pt-8 pb-20 md:px-8 lg:pt-10">
      <header className="flex items-center justify-between">
        <Logo href="/" />
        <ProfileMenu user={user} profile={profile} onSettings={() => setSettingsOpen(true)} />
      </header>

      <main id="main" className="flex flex-col">
        <section aria-labelledby="greeting" className="mt-12 flex flex-col items-center gap-2.5 text-center lg:mt-16">
          <RudiText noMargin className="preset-3 text-brand">
            Hello, {firstName}!
          </RudiText>
          <RudiHeading level={1} id="greeting" noMargin className="preset-1 text-ink">
            How are you feeling today?
          </RudiHeading>
          <RudiText noMargin className="preset-6 font-normal text-ink-2">
            <time dateTime={today}>{longDate(today)}</time>
          </RudiText>
          {!todayEntry && (
            <RudiButton className="mt-12 lg:mt-14" onPress={() => setLogOpen(true)}>
              Log today’s mood
            </RudiButton>
          )}
        </section>

        {todayEntry && <TodayCards entry={todayEntry} />}

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[370px_minmax(0,1fr)]">
          <AverageCards {...averages(entries)} />
          <TrendsChart slots={chartSlots(entries, today)} />
        </div>
      </main>

      <LogMoodDialog isOpen={logOpen} onClose={() => setLogOpen(false)} today={today} />
      <SettingsDialog isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} profile={profile} />
    </div>
  )
}
