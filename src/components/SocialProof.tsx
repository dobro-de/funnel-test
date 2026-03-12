const testimonials = [
  {
    name: 'Michael S.',
    role: 'Geschäftsführer, Metallbau GmbH',
    text: 'Die Analyse hat uns Schwachstellen gezeigt, die wir seit Jahren übersehen haben. Innerhalb von 3 Monaten konnten wir unseren Umsatz um 23% steigern.',
  },
  {
    name: 'Sandra K.',
    role: 'Inhaberin, Steuerberatungskanzlei',
    text: 'Endlich mal eine Analyse, die wirklich konkrete Handlungsempfehlungen liefert. Keine leeren Versprechen, sondern echte Substanz.',
  },
  {
    name: 'Thomas W.',
    role: 'CEO, IT-Dienstleister',
    text: 'Ich war skeptisch, aber die kostenlose Analyse war erstaunlich detailliert. Hat sich absolut gelohnt — wir setzen die Empfehlungen gerade um.',
  },
];

export function SocialProof() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6">
      <p className="eyebrow text-center mb-3">Das sagen unsere Kunden</p>
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Über <span className="text-accent">150+ KMU</span> vertrauen uns
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="card-glow p-6 flex flex-col gap-4">
            {/* Stars */}
            <div className="flex gap-1 text-accent text-lg" aria-label="5 von 5 Sternen">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>{'\u2605'}</span>
              ))}
            </div>
            <p className="text-text-mid text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
            <div className="mt-auto pt-4 border-t border-dark-border">
              <p className="font-semibold text-sm">{t.name}</p>
              <p className="text-text-muted text-xs">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
