import React from 'react';

export function SkeletonCard({ heightClass = 'h-32' }: { heightClass?: string }) {
  return (
    <div
      className={`animate-pulse rounded-3xl border-2 border-[var(--border-muted)] bg-[var(--bg-secondary)] ${heightClass}`}
    />
  );
}
