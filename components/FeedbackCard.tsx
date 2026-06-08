'use client'

import type { FeedbackResult, QuestionType } from '@/lib/types'
import { ScoreBadge } from './ui/Badge'

interface Props {
  feedback: FeedbackResult
  question: string
  answer: string
  type: QuestionType
  onReset: () => void
}

function StarRow({ label, present }: { label: string; present: boolean }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-slate-800 last:border-0">
      <span className="text-sm text-slate-300 font-medium">{label}</span>
      <span
        className={`flex items-center gap-1.5 text-xs font-semibold rounded-full px-2.5 py-0.5 ${
          present
            ? 'bg-emerald-500/15 text-emerald-400'
            : 'bg-rose-500/15 text-rose-400'
        }`}
      >
        {present ? '✓ Present' : '✗ Missing'}
      </span>
    </div>
  )
}

export function FeedbackCard({ feedback, question, answer, type, onReset }: Props) {
  const scoreLabel: Record<string, string> = {
    excellent: 'Outstanding response — you nailed this one.',
    good: 'Solid answer with room to sharpen a few areas.',
    needs_work: 'Good start — review the feedback to level up.',
  }

  return (
    <div className="space-y-6">
      {/* Score header */}
      <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
              Overall Score
            </p>
            <ScoreBadge score={feedback.score} />
            <p className="mt-2 text-sm text-slate-400">{scoreLabel[feedback.score]}</p>
          </div>
        </div>

        {/* Question recap */}
        <div className="mt-4 pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-500 mb-1">Question</p>
          <p className="text-sm text-slate-300 italic">"{question}"</p>
        </div>
      </div>

      {/* Strengths */}
      <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-5">
        <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <span>✓</span> Strengths
        </p>
        <ul className="space-y-2">
          {feedback.strengths.map((s, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
              <span className="text-emerald-400 mt-0.5 shrink-0">•</span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Areas to improve */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-5">
        <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <span>↑</span> Areas to Improve
        </p>
        <ul className="space-y-2">
          {feedback.improvements.map((s, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
              <span className="text-amber-400 mt-0.5 shrink-0">•</span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* STAR breakdown */}
      {type === 'behavioral' && feedback.starBreakdown && (
        <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
            STAR Framework Breakdown
          </p>
          <StarRow label="Situation" present={feedback.starBreakdown.situation} />
          <StarRow label="Task" present={feedback.starBreakdown.task} />
          <StarRow label="Action" present={feedback.starBreakdown.action} />
          <StarRow label="Result" present={feedback.starBreakdown.result} />
        </div>
      )}

      {/* Your answer */}
      <details className="group rounded-xl border border-slate-800 bg-slate-900/40">
        <summary className="cursor-pointer select-none px-5 py-3.5 text-sm font-medium text-slate-400 hover:text-slate-300 transition-colors flex items-center gap-2">
          <span className="group-open:rotate-90 transition-transform inline-block text-xs">▶</span>
          Your answer
        </summary>
        <div className="px-5 pb-4 pt-1 text-sm text-slate-400 leading-relaxed border-t border-slate-800">
          {answer}
        </div>
      </details>

      {/* Reset */}
      <button
        onClick={onReset}
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-indigo-500 hover:text-indigo-300 cursor-pointer"
      >
        ← Try Another Question
      </button>
    </div>
  )
}
