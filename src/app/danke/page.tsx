import Link from 'next/link';

export default function DankePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-lg text-center flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold">
          Fast geschafft!
        </h1>

        <p className="text-text-mid text-lg">
          Wir haben Ihnen eine Bestätigungs-E-Mail gesendet.
          <br />
          <strong className="text-text">Bitte klicken Sie auf den Link in der E-Mail</strong>, um Ihre Analyse zu erhalten.
        </p>

        <div className="card-glow p-6 w-full text-left">
          <p className="text-sm text-text-muted mb-1">Nächster Schritt:</p>
          <p className="text-text">
            Prüfen Sie Ihr Postfach (auch den Spam-Ordner) und bestätigen Sie Ihre E-Mail-Adresse.
          </p>
        </div>

        {/* OTO Teaser */}
        <div className="border border-accent/30 rounded-2xl p-6 w-full bg-accent/5">
          <p className="eyebrow mb-2">Exklusives Angebot — nur jetzt</p>
          <h2 className="text-xl font-bold mb-2">
            Möchten Sie noch schneller Ergebnisse?
          </h2>
          <p className="text-text-mid text-sm mb-4">
            Erhalten Sie unsere Premium-Analyse mit persönlicher Strategieberatung — zum einmaligen Sonderpreis.
          </p>
          <Link
            href="/oto"
            className="inline-block w-full py-3 bg-accent text-bg font-bold rounded-xl text-center text-lg"
          >
            Jetzt Angebot ansehen &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
