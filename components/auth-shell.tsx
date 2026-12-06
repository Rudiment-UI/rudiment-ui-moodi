import { RudiHeading, RudiText } from 'rudiment-ui'
import { Logo } from './logo'

/** Centered logo above a white card, as in the Sign Up, Log In and Onboarding frames. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col items-center px-4 pt-20 pb-10">
      <Logo className="mb-12" />
      <div className="w-full max-w-[530px] rounded-2xl bg-card px-4 py-10 shadow-mt sm:px-8">{children}</div>
    </main>
  )
}

export function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 flex flex-col gap-2">
      <RudiHeading level={1} noMargin className="preset-3 text-ink">
        {title}
      </RudiHeading>
      <RudiText noMargin className="preset-6 font-normal text-ink-2">
        {subtitle}
      </RudiText>
    </div>
  )
}
