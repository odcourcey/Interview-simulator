import type { Score } from '@/lib/types'

const scoreConfig: Record<Score, { label: string; classes: string }> = {
  excellent: {
    label: 'Excellent',
    classes: 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30',
  },
  good: {
    label: 'Good',
    classes: 'bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/30',
  },
  needs_work: {
    label: 'Needs Work',
    classes: 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30',
  },
}

export function ScoreBadge({ score }: { score: Score }) {
  const { label, classes } = scoreConfig[score]
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${classes}`}>
      {label}
    </span>
  )
}

export function Tag({ children, color = 'slate' }: { children: React.ReactNode; color?: string }) {
  const colors: Record<string, string> = {
    slate: 'bg-slate-800 text-slate-300',
    indigo: 'bg-indigo-900/50 text-indigo-300',
  }
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${colors[color] ?? colors.slate}`}>
      {children}
    </span>
  )
}
