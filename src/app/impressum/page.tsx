export default function ImpressumPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Impressum</h1>

        {/* TODO: Impressum mit echten Daten befüllen */}
        <div className="space-y-6 text-text-mid text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-text mb-2">Angaben gemäß § 5 TMG</h2>
            <p>
              [Firmenname]<br />
              [Straße Hausnummer]<br />
              [PLZ Ort]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">Vertreten durch</h2>
            <p>[Geschäftsführer / Inhaber]</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">Kontakt</h2>
            <p>
              Telefon: [Telefonnummer]<br />
              E-Mail: [E-Mail-Adresse]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              [USt-IdNr.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">Handelsregister</h2>
            <p>
              Registergericht: [Amtsgericht]<br />
              Registernummer: [HRB-Nummer]
            </p>
          </section>
        </div>

        <div className="mt-12">
          <a href="/" className="text-accent text-sm underline">
            &larr; Zurück zur Startseite
          </a>
        </div>
      </div>
    </main>
  );
}
