import Link from 'next/link';

export default function OTODeclinePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-lg text-center flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold">Kein Problem!</h1>

        <p className="text-text-mid text-lg">
          Sie erhalten trotzdem Ihre kostenlose Analyse per E-Mail.
          Überprüfen Sie Ihr Postfach und bestätigen Sie Ihre E-Mail-Adresse.
        </p>

        <div className="card-glow p-6 w-full">
          <p className="text-sm text-text-mid">
            Falls Sie es sich anders überlegen — das Angebot ist leider nur einmalig verfügbar.
            Wir wünschen Ihnen viel Erfolg mit Ihrer Analyse!
          </p>
        </div>

        <Link
          href="/"
          className="text-accent text-sm underline"
        >
          Zurück zur Startseite
        </Link>
      </div>
    </main>
  );
}
