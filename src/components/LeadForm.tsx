'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export function LeadForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'hero-form',
        }),
      });

      if (!res.ok) throw new Error('Fehler beim Senden');

      // Track conversion
      document.dispatchEvent(
        new CustomEvent('lead_captured', { detail: { email, source: 'hero-form' } })
      );

      router.push('/danke');
    } catch {
      setError('Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md" data-event="lead_form">
      <div className="flex flex-col gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ihre beste E-Mail-Adresse"
          className="w-full px-4 py-3.5 bg-surface border border-dark-border rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-accent/50 transition-colors"
          disabled={loading}
        />

        <motion.button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-accent text-bg font-bold rounded-xl text-lg disabled:opacity-50 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(var(--accent-rgb), 0.4)',
              '0 0 0 12px rgba(var(--accent-rgb), 0)',
            ],
          }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
          data-event="cta_clicked"
          data-variant="hero"
        >
          {loading ? 'Wird gesendet...' : 'Kostenlose Analyse anfordern \u2192'}
        </motion.button>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <p className="text-text-muted text-xs text-center">
          100% kostenlos. Kein Spam. Jederzeit abmeldbar.
        </p>
      </div>
    </form>
  );
}
