import React from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="sketch-card rounded-3xl bg-[var(--bg-secondary)] p-8 text-center">
      <h2 className="text-lg font-extrabold text-[var(--text-primary)]">{title}</h2>
      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{description}</p>
    </div>
  );
}
