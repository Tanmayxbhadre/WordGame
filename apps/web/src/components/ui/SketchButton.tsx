import React from 'react';

interface SketchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function SketchButton({
  variant = 'secondary',
  className = '',
  children,
  ...props
}: SketchButtonProps) {
  const variantClasses =
    variant === 'primary'
      ? 'bg-[var(--accent)] text-white'
      : variant === 'danger'
        ? 'bg-[var(--danger)] text-white'
        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)]';

  return (
    <button
      {...props}
      className={`sketch-btn inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold disabled:opacity-40 ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}
