'use client';

import { useState, useEffect } from 'react';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!document.cookie.includes('cookie_consent=')) {
      setShow(true);
    }
  }, []);

  function accept() {
    document.cookie = 'cookie_consent=all;max-age=31536000;path=/';
    setShow(false);
    // Hier Tracking-Scripts laden (GA, Pixel, Clarity)
  }

  function decline() {
    document.cookie = 'cookie_consent=essential;max-age=31536000;path=/';
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="max-w-2xl mx-auto bg-bg-alt border border-dark-border rounded-2xl p-6 shadow-2xl">
        <p className="text-sm text-text-mid mb-4">
          Wir nutzen Cookies, um Ihnen das beste Erlebnis zu bieten und unsere Seite zu verbessern.
          Mehr dazu in unserer{' '}
          <a href="/datenschutz" className="text-accent underline">
            Datenschutzerklärung
          </a>
          .
        </p>
        <div className="flex gap-3">
          <button
            onClick={accept}
            className="px-6 py-2.5 bg-accent text-bg font-semibold rounded-lg text-sm cursor-pointer"
          >
            Alle akzeptieren
          </button>
          <button
            onClick={decline}
            className="px-6 py-2.5 border border-dark-border text-text-mid rounded-lg text-sm hover:text-text transition-colors cursor-pointer"
          >
            Nur notwendige
          </button>
        </div>
      </div>
    </div>
  );
}
