'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SetupForm } from '@/components/SetupForm'
import { QuestionCard } from '@/components/QuestionCard'
import { FeedbackCard } from '@/components/FeedbackCard'
import type { FeedbackResult, GeneratedQuestion, QuestionType, SetupConfig } from '@/lib/types'

type Step = 'setup' | 'question' | 'feedback'

const STEP_LABELS: Record<Step, string> = {
  setup: 'Configure',
  question: 'Answer',
  feedback: 'Feedback',
}
const STEPS: Step[] = ['setup', 'question', 'feedback']

export default function InterviewPage() {
  const [step, setStep] = useState<Step>('setup')
  const [config, setConfig] = useState<SetupConfig | null>(null)
  const [generatedQ, setGeneratedQ] = useState<GeneratedQuestion | null>(null)
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null)
  const [submittedAnswer, setSubmittedAnswer] = useState('')
  const [loadingQuestion, setLoadingQuestion] = useState(false)
  const [loadingFeedback, setLoadingFeedback] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleGenerate(cfg: SetupConfig) {
    setConfig(cfg)
    setLoadingQuestion(true)
    setError(null)
    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: cfg.type,
          difficulty: cfg.difficulty,
          jobDescription: cfg.jobDescription || undefined,
        }),
      })
      if (!res.ok) throw new Error('Failed to generate question.')
      const data: GeneratedQuestion = await res.json()
      setGeneratedQ(data)
      setStep('question')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoadingQuestion(false)
    }
  }

  async function handleSubmitAnswer(answer: string, isMultipleChoice: boolean) {
    if (!config || !generatedQ) return
    setSubmittedAnswer(answer)
    setLoadingFeedback(true)
    setError(null)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: generatedQ.question,
          answer,
          type: config.type as QuestionType,
          isMultipleChoice,
        }),
      })
      if (!res.ok) throw new Error('Failed to analyze answer.')
      const data: FeedbackResult = await res.json()
      setFeedback(data)
      setStep('feedback')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoadingFeedback(false)
    }
  }

  function handleReset() {
    setStep('setup')
    setConfig(null)
    setGeneratedQ(null)
    setFeedback(null)
    setSubmittedAnswer('')
    setError(null)
  }

  const currentStepIndex = STEPS.indexOf(step)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Nav */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            ← PrepIQ
          </Link>
          {/* Step progress */}
          <div className="flex items-center gap-1">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <div
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all
                    ${i === currentStepIndex
                      ? 'bg-indigo-600 text-white'
                      : i < currentStepIndex
                      ? 'text-indigo-400'
                      : 'text-slate-600'}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${i <= currentStepIndex ? 'bg-current' : 'bg-slate-700'}`} />
                  {STEP_LABELS[s]}
                </div>
                {i < STEPS.length - 1 && (
                  <span className={`text-xs ${i < currentStepIndex ? 'text-indigo-700' : 'text-slate-800'}`}>›</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-3 text-sm text-rose-400">
            {error}
          </div>
        )}

        {step === 'setup' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-1">Set Up Your Practice</h1>
            <p className="text-slate-400 text-sm mb-8">
              Tailored for Business & Finance — consulting, finance, ops, and strategy roles.
            </p>
            <SetupForm onGenerate={handleGenerate} loading={loadingQuestion} />
          </div>
        )}

        {step === 'question' && generatedQ && config && (
          <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-1">Answer the Question</h1>
            <p className="text-slate-400 text-sm mb-8">
              Take your time — write a full answer or select the best option.
            </p>
            <QuestionCard
              question={generatedQ}
              config={config}
              onSubmit={handleSubmitAnswer}
              loading={loadingFeedback}
            />
          </div>
        )}

        {step === 'feedback' && feedback && config && generatedQ && (
          <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-1">AI Feedback</h1>
            <p className="text-slate-400 text-sm mb-8">
              Detailed analysis of your response with personalized coaching.
            </p>
            <FeedbackCard
              feedback={feedback}
              question={generatedQ.question}
              answer={submittedAnswer}
              type={config.type}
              onReset={handleReset}
            />
          </div>
        )}
      </main>
    </div>
  )
}
