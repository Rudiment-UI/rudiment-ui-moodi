'use client'

import { useState } from 'react'
import {
  RudiButton,
  RudiCheckbox,
  RudiCheckboxGroup,
  RudiDialog,
  RudiRadio,
  RudiRadioGroup,
  RudiTextarea,
  rudiToast,
} from 'rudiment-ui'
import { logMoodAction } from '@/app/actions'
import { FEELINGS, MAX_FEELINGS, MAX_JOURNAL, MOODS, SLEEP, moodImage, type MoodValue, type SleepLevel } from '@/lib/moods'

const STEPS = 4

type Draft = { mood: string; feelings: string[]; journal: string; sleep: string }
const EMPTY: Draft = { mood: '', feelings: [], journal: '', sleep: '' }

type Props = { isOpen: boolean; onClose: () => void; today: string }

/** The four-step "Log your mood" flow: mood, feelings, reflection, sleep. */
export function LogMoodDialog({ isOpen, onClose, today }: Props) {
  return (
    <RudiDialog isOpen={isOpen} onClose={onClose} title="Log your mood" className="mt-log-dialog">
      {/* Remounts on every open, so each check-in starts from step 1. */}
      {isOpen && <LogMoodSteps onDone={onClose} today={today} />}
    </RudiDialog>
  )
}

function LogMoodSteps({ onDone, today }: { onDone: () => void; today: string }) {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(EMPTY)
  const [error, setError] = useState<string>()
  const [pending, setPending] = useState(false)

  const tooManyFeelings = draft.feelings.length > MAX_FEELINGS
  const update = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }))
    setError(undefined)
  }

  function validate(): string | undefined {
    if (step === 0 && !draft.mood) return 'Please select a mood before continuing.'
    if (step === 1 && tooManyFeelings) return `You can only select a maximum of ${MAX_FEELINGS} tags.`
    if (step === 2 && !draft.journal.trim()) return 'Please write a few words about your day before continuing.'
    if (step === 3 && !draft.sleep) return 'Please select how many hours you slept before continuing.'
  }

  async function next() {
    const problem = validate()
    setError(problem)
    if (problem) return
    if (step < STEPS - 1) return setStep(step + 1)

    setPending(true)
    const result = await logMoodAction({
      date: today,
      mood: Number(draft.mood) as MoodValue,
      feelings: draft.feelings,
      journal: draft.journal,
      sleep: Number(draft.sleep) as SleepLevel,
    })
    setPending(false)
    if (!result.ok) return setError(result.error)
    rudiToast.success('Mood logged', { description: 'Nice work checking in today.' })
    onDone()
  }

  return (
    <form
      className="mt-step flex flex-col"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        next()
      }}
    >
      <ol className="m-0 mb-8 grid list-none grid-cols-4 gap-4 p-0" aria-label={`Step ${step + 1} of ${STEPS}`}>
        {Array.from({ length: STEPS }, (_, i) => (
          <li
            key={i}
            aria-current={i === step ? 'step' : undefined}
            className={`h-1.5 rounded-full ${i <= step ? 'bg-brand' : 'bg-[var(--mt-blue-200)]'}`}
          >
            <span className="sr-only">
              Step {i + 1}
              {i < step ? ', done' : i === step ? ', current' : ''}
            </span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <RudiRadioGroup
          label="How was your mood today?"
          value={draft.mood || null}
          onChange={(mood) => update({ mood })}
          errorMessage={error}
          className="mt-tiles"
        >
          {MOODS.map((m) => (
            <RudiRadio key={m.value} value={String(m.value)} className="mt-tile">
              <span>{m.label}</span>
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative face */}
              <img src={moodImage(m)} alt="" width={38} height={38} />
            </RudiRadio>
          ))}
        </RudiRadioGroup>
      )}

      {step === 1 && (
        <RudiCheckboxGroup
          label="How did you feel?"
          value={draft.feelings}
          onChange={(feelings) => {
            update({ feelings })
            if (feelings.length > MAX_FEELINGS) setError(`You can only select a maximum of ${MAX_FEELINGS} tags.`)
          }}
          errorMessage={error}
          className="mt-chips"
        >
          <p className="m-0 preset-6 font-normal text-ink-2">Select up to three tags:</p>
          <div className="mt-chips__options">
            {FEELINGS.map((f) => (
              <RudiCheckbox key={f} value={f} className="mt-chip">
                {f}
              </RudiCheckbox>
            ))}
          </div>
        </RudiCheckboxGroup>
      )}

      {step === 2 && (
        <RudiTextarea
          label="Write about your day..."
          placeholder="Today, I felt…"
          value={draft.journal}
          onChange={(journal) => update({ journal: journal.slice(0, MAX_JOURNAL) })}
          maxLength={MAX_JOURNAL}
          description={`${draft.journal.length}/${MAX_JOURNAL}`}
          errorMessage={error}
          resize="none"
          rows={5}
          autoFocus
          className="mt-counter"
        />
      )}

      {step === 3 && (
        <RudiRadioGroup
          label="How many hours did you sleep last night?"
          value={draft.sleep || null}
          onChange={(sleep) => update({ sleep })}
          errorMessage={error}
          className="mt-tiles"
        >
          {SLEEP.map((s) => (
            <RudiRadio key={s.level} value={String(s.level)} className="mt-tile">
              {s.label}
            </RudiRadio>
          ))}
        </RudiRadioGroup>
      )}

      <RudiButton type="submit" isLoading={pending} className="mt-8 w-full">
        {step === STEPS - 1 ? 'Submit' : 'Continue'}
      </RudiButton>
    </form>
  )
}
