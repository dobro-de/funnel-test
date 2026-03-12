import Link from 'next/link';

export default function OTOPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full text-center flex flex-col items-center gap-6">
        {/* Urgency header */}
        <p className="eyebrow">Nur einmal — exklusiv für Sie</p>

        <h1 className="text-3xl md:text-4xl font-bold">
          {/* TODO: OTO-Headline anpassen */}
          Upgrade auf unsere <span className="text-accent">Premium-Analyse</span> mit persönlicher Beratung
        </h1>

        <p className="text-text-mid text-lg max-w-lg">
          {/* TODO: OTO-Beschreibung anpassen */}
          Statt nur Schwachstellen zu erkennen, erhalten Sie einen kompletten
          Maßnahmenplan — inklusive 60-Minuten Strategiegespräch mit unseren Experten.
        </p>

        {/* What's included */}
        <div className="card-glow p-6 w-full text-left">
          <h3 className="font-bold mb-4">Das ist enthalten:</h3>
          <ul className="space-y-3">
            {[
              'Detaillierte Premium-Analyse (30+ Seiten)',
              'Persönliches 60-Min Strategiegespräch',
              'Individuelle Wachstums-Roadmap',
              'Konkurrenzanalyse Ihres Marktes',
              '90-Tage E-Mail-Support',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Price with anchor */}
        <div>
          <span className="text-text-muted line-through text-xl mr-2">&euro;497</span>
          <span className="text-5xl font-bold">&euro;197</span>
        </div>

        {/* Guarantee */}
        <div className="flex items-center gap-3 bg-green-500/5 border border-green-500/20 p-4 rounded-xl w-full text-left">
          <svg className="w-8 h-8 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <p className="text-sm">
            <strong>30-Tage Geld-zurück-Garantie.</strong>{' '}
            <span className="text-text-mid">Kein Risiko — testen Sie uns.</span>
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/oto/kaufen"
          className="block w-full py-4 bg-accent text-bg font-bold rounded-xl text-lg text-center"
        >
          Ja, ich nehme das Angebot &rarr;
        </Link>

        {/* Decline — clearly visible, no dark pattern */}
        <Link href="/oto/nein" className="text-sm text-text-muted underline">
          Nein danke, ich verzichte auf dieses Angebot
        </Link>
      </div>
    </main>
  );
}
