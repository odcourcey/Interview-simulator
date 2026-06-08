'use client'

import { useState } from 'react'
import type { Difficulty, QuestionType, SetupConfig } from '@/lib/types'
import { Spinner } from './ui/Spinner'

const TYPES: { value: QuestionType; label: string; description: string }[] = [
  {
    value: 'behavioral',
    label: 'Behavioral',
    description: 'STAR method — past experiences & actions',
  },
  {
    value: 'case',
    label: 'Open-ended Case',
    description: 'Business problem-solving & analysis',
  },
  {
    value: 'situational',
    label: 'Situational',
    description: 'Hypothetical scenarios & judgment calls',
  },
]

const DIFFICULTIES: { value: Difficulty; label: string; color: string }[] = [
  { value: 'easy', label: 'Easy', color: 'emerald' },
  { value: 'medium', label: 'Medium', color: 'amber' },
  { value: 'hard', label: 'Hard', color: 'rose' },
]

interface Props {
  onGenerate: (config: SetupConfig) => Promise<void>
  loading: boolean
}

export function SetupForm({ onGenerate, loading }: Props) {
  const [type, setType] = useState<QuestionType>('behavioral')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [jobDescription, setJobDescription] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onGenerate({ type, difficulty, jobDescription })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Question Type */}
      <fieldset>
        <legend className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Question Type
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setType(t.value)}
              className={`relative rounded-xl border p-4 text-left transition-all cursor-pointer
                ${
                  type === t.value
                    ? 'border-indigo-500 bg-indigo-950/60 ring-1 ring-indigo-500/50'
                    : 'border-slate-700 bg-slate-900 hover:border-slate-600 hover:bg-slate-800/60'
                }`}
            >
              {type === t.value && (
                <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-indigo-400" />
              )}
              <p className="font-semibold text-slate-100 text-sm">{t.label}</p>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">{t.description}</p>
            </button>
          ))}
        </div>
      </fieldset>

      {/* Difficulty */}
      <fieldset>
        <legend className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Difficulty
        </legend>
        <div className="flex gap-3">
          {DIFFICULTIES.map((d) => {
            const active = difficulty === d.value
            const colorMap: Record<string, string> = {
              emerald: active
                ? 'border-emerald-500 bg-emerald-950/50 text-emerald-300 ring-1 ring-emerald-500/40'
                : 'border-slate-700 text-slate-400 hover:border-slate-600',
              amber: active
                ? 'border-amber-500 bg-amber-950/50 text-amber-300 ring-1 ring-amber-500/40'
                : 'border-slate-700 text-slate-400 hover:border-slate-600',
              rose: active
                ? 'border-rose-500 bg-rose-950/50 text-rose-300 ring-1 ring-rose-500/40'
                : 'border-slate-700 text-slate-400 hover:border-slate-600',
            }
            return (
              <button
                key={d.value}
                type="button"
                onClick={() => setDifficulty(d.value)}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer bg-slate-900 ${colorMap[d.color]}`}
              >
                {d.label}
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* Job Description */}
      <fieldset>
        <legend className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Job Description{' '}
          <span className="normal-case font-normal text-slate-500">(optional)</span>
        </legend>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste a job description to get questions tailored to the role..."
          rows={4}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 resize-none transition-colors focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
        />
      </fieldset>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition-all hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
      >
        {loading ? (
          <>
            <Spinner size="sm" />
            Generating question…
          </>
        ) : (
          'Generate Question →'
        )}
      </button>
    </form>
  )
}
