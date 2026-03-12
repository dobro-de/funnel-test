export default function DatenschutzPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Datenschutzerklärung</h1>

        {/* TODO: Datenschutzerklärung mit echten Daten befüllen */}
        <div className="space-y-8 text-text-mid text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-text mb-2">1. Datenschutz auf einen Blick</h2>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
              personenbezogenen Daten passiert, wenn Sie diese Website besuchen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">2. Verantwortliche Stelle</h2>
            <p>
              [Firmenname]<br />
              [Straße Hausnummer]<br />
              [PLZ Ort]<br />
              E-Mail: [E-Mail-Adresse]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">3. Datenerfassung auf dieser Website</h2>
            <h3 className="font-semibold text-text mt-4 mb-1">Kontaktformular / Lead-Formular</h3>
            <p>
              Wenn Sie uns über das Formular kontaktieren, werden Ihre Angaben (E-Mail-Adresse)
              zur Bearbeitung der Anfrage bei uns gespeichert. Eine Weitergabe an Dritte erfolgt nicht.
              Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).
            </p>

            <h3 className="font-semibold text-text mt-4 mb-1">Double Opt-In</h3>
            <p>
              Wir verwenden das Double-Opt-In-Verfahren. Ihre E-Mail-Adresse wird erst nach
              Bestätigung über den zugesandten Link für den Versand genutzt.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">4. Cookies</h2>
            <p>
              Diese Website verwendet Cookies. Technisch notwendige Cookies werden automatisch
              gesetzt. Analyse-Cookies werden erst nach Ihrer Einwilligung aktiviert.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">5. Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und
              Einschränkung der Verarbeitung Ihrer Daten. Wenden Sie sich dafür an die
              oben genannte verantwortliche Stelle.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text mb-2">6. Widerrufsrecht</h2>
            <p>
              Ihre Einwilligung können Sie jederzeit widerrufen. Senden Sie dazu eine E-Mail
              an die oben genannte Adresse.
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
