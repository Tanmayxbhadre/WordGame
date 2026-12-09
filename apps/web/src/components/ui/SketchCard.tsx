import React from 'react';

interface SketchCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SketchCard({ children, className = '' }: SketchCardProps) {
  return (
    <div className={`sketch-card rounded-3xl bg-[var(--bg-secondary)] p-6 ${className}`}>
      {children}
    </div>
  );
}
