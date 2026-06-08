import Link from 'next/link'

const FEATURES = [
  {
    icon: '🎯',
    title: 'Three Question Modes',
    description:
      'Behavioral (STAR), open-ended case analysis, and situational judgment — covering every format used in consulting and finance interviews.',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Feedback',
    description:
      'Claude analyzes your answer in depth: what you did well, what you missed, and a STAR framework breakdown for behavioral questions.',
  },
  {
    icon: '📋',
    title: 'Role-Tailored Questions',
    description:
      'Paste a job description and get questions crafted specifically for that role — so every practice session maps to real interviews.',
  },
  {
    icon: '✍️',
    title: 'Two Answer Modes',
    description:
      'Free-write your answer for deep practice, or work through multiple-choice options when you want to test your instincts quickly.',
  },
  {
    icon: '📈',
    title: 'Calibrated for Entry-Level',
    description:
      'Questions and feedback are tuned for new-grad and early-career candidates — honest expectations, no senior-level gotchas.',
  },
  {
    icon: '⚡',
    title: 'Three Difficulty Levels',
    description:
      'From straightforward warm-up questions to challenging, nuanced scenarios — build up progressively at your own pace.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Nav */}
      <nav className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-bold tracking-tight text-white">PrepIQ</span>
          <Link
            href="/interview"
            className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Start Practicing
          </Link>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[500px] w-[800px] rounded-full bg-indigo-600/10 blur-3xl" />
          </div>

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/50 px-3 py-1 text-xs font-medium text-indigo-300 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Powered by Claude AI
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
              Interview prep that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                actually coaches you
              </span>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed mb-10">
              Practice behavioral, case, and situational questions tailored to Business &amp; Finance
              roles. Get deep AI feedback after every answer — not just a score, but real coaching.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/interview"
                className="rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/50 hover:bg-indigo-500 transition-all"
              >
                Start a Practice Session →
              </Link>
              <a
                href="#features"
                className="rounded-xl border border-slate-700 bg-slate-900 px-7 py-3.5 text-sm font-semibold text-slate-300 hover:border-slate-600 hover:text-white transition-all"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {[
                ['3', 'Question types'],
                ['3', 'Difficulty levels'],
                ['STAR', 'Framework analysis'],
                ['∞', 'Practice sessions'],
              ].map(([val, label]) => (
                <div key={label} className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-indigo-400">{val}</span>
                  <span className="text-sm text-slate-500">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-3">Everything you need to prepare</h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              Built specifically for entry-level candidates pursuing consulting, finance, operations,
              and strategy roles.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 hover:border-slate-700 transition-colors"
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-slate-100 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-slate-800/60 bg-slate-900/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
            <h2 className="text-2xl font-bold text-white text-center mb-12">How it works</h2>
            <div className="space-y-6">
              {[
                {
                  step: '01',
                  title: 'Configure your session',
                  desc: 'Choose the question type, difficulty, and optionally paste a job description for role-tailored questions.',
                },
                {
                  step: '02',
                  title: 'Answer the question',
                  desc: 'Write a free-form response using the STAR method, or work through four multiple-choice options.',
                },
                {
                  step: '03',
                  title: 'Get detailed AI coaching',
                  desc: "Claude analyzes your answer against the STAR framework, highlights what you nailed, and pinpoints exactly what to improve.",
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-5">
                  <div className="shrink-0 h-10 w-10 rounded-xl bg-indigo-900/60 border border-indigo-700/40 flex items-center justify-center text-xs font-bold text-indigo-400">
                    {step}
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-slate-100 mb-1">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/interview"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 hover:bg-indigo-500 transition-all"
              >
                Start Practicing Now →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/60 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="text-xs text-slate-600">PrepIQ — AI Interview Coach</span>
          <span className="text-xs text-slate-700">Powered by Anthropic Claude</span>
        </div>
      </footer>
    </div>
  )
}
