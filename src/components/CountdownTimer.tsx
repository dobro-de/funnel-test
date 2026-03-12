'use client';

import { useEffect, useState } from 'react';

function getOrSetDeadline(): number {
  const key = 'funnel_deadline';
  const stored = document.cookie.match(new RegExp(`${key}=([^;]+)`))?.[1];
  if (stored) return parseInt(stored);
  const deadline = Date.now() + 48 * 60 * 60 * 1000;
  document.cookie = `${key}=${deadline};max-age=${48 * 3600};path=/`;
  return deadline;
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ h: 47, m: 59, s: 59 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const deadline = getOrSetDeadline();

    const tick = () => {
      const diff = Math.max(0, deadline - Date.now());
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  const units = [
    { label: 'Std', value: timeLeft.h },
    { label: 'Min', value: timeLeft.m },
    { label: 'Sek', value: timeLeft.s },
  ];

  return (
    <div className="flex items-center gap-3 justify-center">
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <div className="bg-accent text-bg font-mono font-bold text-2xl px-3 py-2 rounded-lg min-w-[3.5rem] text-center">
            {pad(unit.value)}
          </div>
          <span className="text-xs text-text-muted mt-1">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
