'use client'

import { useEffect, useRef, useState } from 'react'
import { RudiAvatar, RudiButton, RudiForm, RudiIcon, RudiInput, RudiText } from 'rudiment-ui'
import { saveProfileAction } from '@/app/actions'
import { ICONS } from '@/lib/icons'
import { avatarError, nameError } from '@/lib/validation'

type Props = {
  initialName?: string
  initialAvatarUrl?: string | null
  submitLabel: string
  onSaved: () => void
}

/**
 * Name + profile picture form, shared by onboarding and the settings dialog.
 * The upload control is a hidden file input opened by a Rudiment button: Rudiment has no file
 * picker (see docs/custom-ui.md).
 */
export function ProfileForm({ initialName = '', initialAvatarUrl = null, submitLabel, onSaved }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(initialAvatarUrl)
  const [errors, setErrors] = useState<{ name?: string; avatar?: string; form?: string }>({})
  const [pending, setPending] = useState(false)

  // Revoke the last object URL made for a preview when the form unmounts.
  const objectUrl = useRef<string | null>(null)
  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
  }, [])

  function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0]
    event.target.value = ''
    if (!picked) return
    const invalid = avatarError(picked)
    setErrors((e) => ({ ...e, avatar: invalid }))
    if (invalid) return
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    objectUrl.current = URL.createObjectURL(picked)
    setFile(picked)
    setPreview(objectUrl.current)
  }

  async function onSubmit(data: FormData) {
    const name = String(data.get('name') ?? '')
    const invalidName = nameError(name)
    setErrors((e) => ({ ...e, name: invalidName, form: undefined }))
    if (invalidName || errors.avatar) return
    const form = new FormData()
    form.set('name', name.trim())
    if (file) form.set('avatar', file)
    setPending(true)
    const result = await saveProfileAction(form)
    setPending(false)
    if (!result.ok) return setErrors((e) => ({ ...e, form: result.error }))
    onSaved()
  }

  return (
    <RudiForm onSubmit={onSubmit} errors={errors.form ? [errors.form] : []} noValidate className="flex flex-col gap-6">
      <RudiInput
        id="name"
        name="name"
        label="Name"
        placeholder="Jane Appleseed"
        autoComplete="name"
        defaultValue={initialName}
        errorMessage={errors.name}
      />
      <div className="flex items-start gap-5">
        {preview ? (
          <RudiAvatar src={preview} alt="" size="lg" className="size-16 shrink-0" />
        ) : (
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-muted text-white" aria-hidden="true">
            <RudiIcon icon={ICONS.user} size={32} />
          </span>
        )}
        <div className="flex flex-col items-start gap-2">
          <RudiText noMargin id="avatar-label" className="preset-6 font-normal text-ink">
            Upload Image
          </RudiText>
          <RudiText noMargin id="avatar-hint" className="preset-7 text-ink-2">
            Max 250KB, PNG or JPEG
          </RudiText>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={onPick}
          />
          <RudiButton
            variant="secondary"
            size="sm"
            className="mt-2"
            aria-describedby={errors.avatar ? 'avatar-hint avatar-error' : 'avatar-hint'}
            onPress={() => fileRef.current?.click()}
          >
            {file ? 'Change' : 'Upload'}
          </RudiButton>
          {file && (
            <RudiText noMargin className="preset-9 text-ink-2">
              {file.name}
            </RudiText>
          )}
          {errors.avatar && (
            <p id="avatar-error" role="alert" className="m-0 flex items-center gap-1.5 preset-9 text-error">
              <RudiIcon icon="lucide:circle-alert" size={14} />
              {errors.avatar}
            </p>
          )}
        </div>
      </div>
      <RudiButton type="submit" isLoading={pending} className="w-full">
        {submitLabel}
      </RudiButton>
    </RudiForm>
  )
}
