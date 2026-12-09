'use client';

import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

interface ConnectionBadgeProps {
  status: 'connected' | 'reconnecting' | 'offline';
}

export function ConnectionBadge({ status }: ConnectionBadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-bold capitalize text-[var(--text-secondary)]"
      title={`Connection: ${status}`}
    >
      {status === 'connected' ? (
        <Wifi className="h-3 w-3 text-[var(--success)]" />
      ) : (
        <WifiOff className="h-3 w-3 text-[var(--warning)]" />
      )}
      {status}
    </span>
  );
}
