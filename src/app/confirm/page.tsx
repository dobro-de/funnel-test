import Link from 'next/link';

export default function ConfirmPage() {
  // TODO: Token-Validierung implementieren (wenn E-Mail-Backend konfiguriert)
  // Anleitung: Token aus URL-Params lesen, gegen DB/Store validieren, Lead als bestätigt markieren

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-lg text-center flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold">E-Mail bestätigt!</h1>

        <p className="text-text-mid text-lg">
          Vielen Dank! Ihre E-Mail-Adresse wurde erfolgreich bestätigt.
          Sie erhalten Ihre kostenlose Analyse in Kürze.
        </p>

        <Link
          href="/"
          className="inline-block px-8 py-3 bg-accent text-bg font-bold rounded-xl"
        >
          Zurück zur Startseite
        </Link>
      </div>
    </main>
  );
}
