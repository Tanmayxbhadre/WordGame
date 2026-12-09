import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RulesPage() {
  const rules = [
    'Two players share one evolving word chain.',
    'Each turn lasts 30 seconds (max 5 minutes per match).',
    'Change exactly 1 letter per turn to form a valid English word.',
    'Words cannot be repeated in the same match, including the starting word.',
    'First player to submit the target word wins immediately!',
    'If a turn timer expires, the turn skips. Three consecutive timeouts end the match in a draw.',
  ];

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link
        href="/"
        className="sketch-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" /> Home
      </Link>

      <div className="sketch-card rounded-3xl bg-[var(--bg-secondary)] p-6 sm:p-8">
        <h1 className="text-2xl font-black text-[var(--text-primary)]">How to Play WordShift</h1>
        <ul className="mt-5 space-y-3">
          {rules.map((rule, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--border-subtle)] bg-[var(--accent)] text-xs font-black text-white">
                {idx + 1}
              </span>
              <span className="pt-0.5">{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
