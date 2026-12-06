'use client'

import { useState } from 'react'
import { signup } from '@netlify/identity'
import { RudiAlert, RudiButton, RudiForm, RudiInput, RudiLink, RudiText } from 'rudiment-ui'
import { AuthHeader } from '@/components/auth-shell'
import { MIN_PASSWORD, authMessage, emailError, passwordError } from '@/lib/validation'
import { hardNavigate } from '@/lib/navigation'

export function SignupForm() {
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})
  const [pending, setPending] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)

  async function onSubmit(data: FormData) {
    const email = String(data.get('email') ?? '').trim()
    const password = String(data.get('password') ?? '')
    const next = { email: emailError(email), password: passwordError(password) }
    setErrors(next)
    if (next.email || next.password) return
    setPending(true)
    try {
      const user = await signup(email, password)
      // With autoconfirm off (the default) Identity emails a confirmation link instead of logging in.
      if (user.confirmedAt) hardNavigate('/onboarding')
      else setSentTo(email)
    } catch (error) {
      setErrors({ form: authMessage(error) })
    } finally {
      setPending(false)
    }
  }

  if (sentTo) {
    return (
      <>
        <AuthHeader title="Check your email" subtitle={`We sent a confirmation link to ${sentTo}.`} />
        <RudiAlert variant="info" title="Almost there">
          Open the link in that email to confirm your account. It logs you in so you can set up your profile.
        </RudiAlert>
        <RudiText noMargin align="center" className="mt-6 preset-6 font-normal text-ink-2">
          Already confirmed? <RudiLink href="/login">Log in.</RudiLink>
        </RudiText>
      </>
    )
  }

  return (
    <>
      <AuthHeader title="Create an account" subtitle="Join to track your daily mood and sleep with ease." />
      <RudiForm onSubmit={onSubmit} errors={errors.form ? [errors.form] : []} noValidate className="flex flex-col gap-5">
        <RudiInput
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="name@mail.com"
          autoComplete="email"
          errorMessage={errors.email}
        />
        <RudiInput
          id="password"
          name="password"
          type="password"
          label="Password"
          autoComplete="new-password"
          description={`At least ${MIN_PASSWORD} characters`}
          errorMessage={errors.password}
        />
        <RudiButton type="submit" isLoading={pending} className="mt-3 w-full">
          Sign Up
        </RudiButton>
      </RudiForm>
      <RudiText noMargin align="center" className="mt-5 preset-6 font-normal text-ink-2">
        Already got an account? <RudiLink href="/login">Log in.</RudiLink>
      </RudiText>
    </>
  )
}
