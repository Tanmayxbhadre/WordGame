import React from 'react';

interface WordChainPillProps {
  word: string;
  changedPosition?: number | null;
  isStart?: boolean;
}

export function WordChainPill({
  word,
  changedPosition = null,
  isStart = false,
}: WordChainPillProps) {
  return (
    <span
      className={`rounded-lg border-2 border-[var(--border-subtle)] px-2 py-0.5 font-mono text-xs font-black uppercase ${
        isStart
          ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
          : 'bg-[var(--bg-primary)] text-[var(--text-primary)]'
      }`}
    >
      {word.split('').map((ch, idx) => (
        <span key={idx} className={idx === changedPosition ? 'text-[var(--success)]' : ''}>
          {ch}
        </span>
      ))}
    </span>
  );
}
