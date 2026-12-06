'use client'

import { useState } from 'react'
import { login } from '@netlify/identity'
import { RudiButton, RudiForm, RudiInput, RudiLink, RudiText } from 'rudiment-ui'
import { AuthHeader } from '@/components/auth-shell'
import { authMessage, emailError } from '@/lib/validation'
import { hardNavigate } from '@/lib/navigation'

export function LoginForm() {
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})
  const [pending, setPending] = useState(false)

  async function onSubmit(data: FormData) {
    const email = String(data.get('email') ?? '')
    const password = String(data.get('password') ?? '')
    const next = { email: emailError(email), password: password ? undefined : 'Please enter your password.' }
    setErrors(next)
    if (next.email || next.password) return
    setPending(true)
    try {
      await login(email.trim(), password)
      hardNavigate('/')
    } catch (error) {
      setErrors({ form: authMessage(error) })
      setPending(false)
    }
  }

  return (
    <>
      <AuthHeader title="Welcome back!" subtitle="Log in to continue tracking your mood and sleep." />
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
          autoComplete="current-password"
          errorMessage={errors.password}
        />
        <RudiButton type="submit" isLoading={pending} className="mt-3 w-full">
          Log In
        </RudiButton>
      </RudiForm>
      <RudiText noMargin align="center" className="mt-5 preset-6 font-normal text-ink-2">
        Haven’t got an account? <RudiLink href="/signup">Sign up.</RudiLink>
      </RudiText>
      <RudiText noMargin align="center" className="mt-2 preset-7 text-ink-2">
        <RudiLink href="/forgot-password">Forgot your password?</RudiLink>
      </RudiText>
    </>
  )
}
