'use client'

import { useState } from 'react'
import type { GeneratedQuestion, QuestionType, SetupConfig } from '@/lib/types'
import { Spinner } from './ui/Spinner'
import { Tag } from './ui/Badge'

interface Props {
  question: GeneratedQuestion
  config: SetupConfig
  onSubmit: (answer: string, isMultipleChoice: boolean) => Promise<void>
  loading: boolean
}

const TYPE_LABEL: Record<QuestionType, string> = {
  behavioral: 'Behavioral · STAR',
  case: 'Open-ended Case',
  situational: 'Situational',
}

const DIFFICULTY_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

export function QuestionCard({ question, config, onSubmit, loading }: Props) {
  const [mode, setMode] = useState<'write' | 'choose'>('write')
  const [textAnswer, setTextAnswer] = useState('')
  const [selected, setSelected] = useState<number | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (mode === 'write') {
      if (!textAnswer.trim()) return
      onSubmit(textAnswer, false)
    } else {
      if (selected === null) return
      onSubmit(question.multipleChoice[selected], true)
    }
  }

  const canSubmit =
    !loading && (mode === 'write' ? textAnswer.trim().length > 0 : selected !== null)

  return (
    <div className="space-y-6">
      {/* Header tags */}
      <div className="flex flex-wrap gap-2">
        <Tag color="indigo">{TYPE_LABEL[config.type]}</Tag>
        <Tag>{DIFFICULTY_LABEL[config.difficulty]}</Tag>
        {config.jobDescription && <Tag>Role-tailored</Tag>}
      </div>

      {/* Question */}
      <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
          Interview Question
        </p>
        <p className="text-slate-100 text-lg leading-relaxed font-medium">
          {question.question}
        </p>
        {config.type === 'behavioral' && (
          <div className="mt-4 flex flex-wrap gap-2">
            {['Situation', 'Task', 'Action', 'Result'].map((s) => (
              <span
                key={s}
                className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Answer mode toggle */}
      <div className="flex rounded-lg border border-slate-700 bg-slate-900 p-1 gap-1">
        {(['write', 'choose'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`flex-1 rounded-md py-2 text-sm font-medium transition-all cursor-pointer
              ${mode === m
                ? 'bg-slate-700 text-slate-100 shadow-sm'
                : 'text-slate-400 hover:text-slate-300'}`}
          >
            {m === 'write' ? '✍️ Write answer' : '☑️ Multiple choice'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'write' ? (
          <textarea
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder={
              config.type === 'behavioral'
                ? 'Structure your answer using STAR: describe the Situation, your Task, the Actions you took, and the Result…'
                : 'Write your answer here…'
            }
            rows={8}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 resize-none transition-colors focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 leading-relaxed"
          />
        ) : (
          <div className="space-y-2.5">
            {question.multipleChoice.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelected(i)}
                className={`w-full rounded-xl border p-4 text-left text-sm leading-relaxed transition-all cursor-pointer
                  ${
                    selected === i
                      ? 'border-indigo-500 bg-indigo-950/60 text-slate-100 ring-1 ring-indigo-500/40'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600 hover:bg-slate-800/50'
                  }`}
              >
                <span className={`mr-2 font-semibold ${selected === i ? 'text-indigo-400' : 'text-slate-500'}`}>
                  {String.fromCharCode(65 + i)}.
                </span>
                {opt}
              </button>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition-all hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Spinner size="sm" />
              Analyzing your answer…
            </>
          ) : (
            'Submit for Feedback →'
          )}
        </button>
      </form>
    </div>
  )
}
