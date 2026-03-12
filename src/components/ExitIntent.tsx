'use client';

import { useState, useEffect } from 'react';
import { LeadForm } from './LeadForm';

export function ExitIntent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (e.clientY < 10 && !sessionStorage.getItem('exit_shown')) {
        setShow(true);
        sessionStorage.setItem('exit_shown', '1');
      }
    };
    document.addEventListener('mouseleave', handle);
    return () => document.removeEventListener('mouseleave', handle);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-bg-alt border border-dark-border rounded-2xl p-8 max-w-md relative">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-text-muted hover:text-text transition-colors cursor-pointer"
          aria-label="Schließen"
        >
          &times;
        </button>

        <p className="eyebrow mb-2">Moment — nicht verpassen!</p>
        <h3 className="text-2xl font-bold mb-2">
          Ihre kostenlose Analyse wartet
        </h3>
        <p className="text-text-mid text-sm mb-6">
          Entdecken Sie in 5 Minuten, welches Umsatzpotenzial in Ihrem Unternehmen steckt.
        </p>

        <LeadForm />
      </div>
    </div>
  );
}
