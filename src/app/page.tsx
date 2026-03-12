import { LeadForm } from '@/components/LeadForm';
import { SocialProof } from '@/components/SocialProof';
import { StickyCta } from '@/components/StickyCta';
import { ExitIntent } from '@/components/ExitIntent';
import { CountdownTimer } from '@/components/CountdownTimer';
import { CookieConsent } from '@/components/CookieConsent';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* ── Hero Section ── */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
          <p className="eyebrow">Kostenlos &middot; Unverbindlich &middot; In 5 Minuten</p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Entdecken Sie das{' '}
            <span className="text-accent">ungenutzte Potenzial</span>
            <br />
            in Ihrem Unternehmen
          </h1>

          <p className="text-text-mid text-lg md:text-xl max-w-xl">
            Unsere kostenlose Analyse zeigt Ihnen konkret, wo Sie Umsatz liegen
            lassen &mdash; und wie Sie ihn innerhalb von 90 Tagen steigern.
          </p>

          {/* Countdown */}
          <div className="flex flex-col items-center gap-2">
            <p className="text-text-muted text-sm">Angebot endet in:</p>
            <CountdownTimer />
          </div>

          {/* Lead Form */}
          <div id="lead-form">
            <LeadForm />
          </div>

          {/* Trust indicators next to CTA */}
          <div className="flex flex-wrap justify-center gap-6 text-text-muted text-xs">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              DSGVO-konform
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              150+ Analysen erstellt
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Kein Spam
            </span>
          </div>
        </div>
      </section>

      {/* ── Benefits Section ── */}
      <section className="py-20 px-6 border-t border-dark-border">
        <div className="max-w-5xl mx-auto">
          <p className="eyebrow text-center mb-3">Was Sie erwartet</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            3 Gründe, warum diese Analyse Ihr Business verändert
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '\uD83D\uDD0D',
                title: 'Schwachstellen erkennen',
                desc: 'Wir analysieren Ihre Prozesse und zeigen, wo Umsatz verloren geht \u2014 mit konkreten Zahlen.',
              },
              {
                icon: '\uD83D\uDCCA',
                title: 'Sofort-Ma\u00dfnahmen',
                desc: 'Sie erhalten 3\u20135 umsetzbare Empfehlungen, die Sie sofort implementieren k\u00f6nnen.',
              },
              {
                icon: '\uD83D\uDE80',
                title: 'Wachstums-Roadmap',
                desc: 'Ein klarer 90-Tage-Plan, der Ihnen zeigt, wie Sie Schritt f\u00fcr Schritt wachsen.',
              },
            ].map((item) => (
              <div key={item.title} className="card-glow p-6 text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-text-mid text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Proof Section ── */}
      <section className="py-20 px-6 bg-bg-alt">
        <SocialProof />
      </section>

      {/* ── Final CTA Section ── */}
      <section className="py-20 px-6 border-t border-dark-border">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Bereit, Ihr Potenzial zu entdecken?
          </h2>
          <p className="text-text-mid text-lg">
            Fordern Sie jetzt Ihre kostenlose Analyse an &mdash; bevor das Angebot endet.
          </p>
          <CountdownTimer />
          <LeadForm />
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 border-t border-dark-border text-center text-text-muted text-xs flex flex-col md:flex-row items-center justify-center gap-4">
        <span>&copy; 2026 Unternehmensanalyse</span>
        <a href="/impressum" className="hover:text-text transition-colors">
          Impressum
        </a>
        <a href="/datenschutz" className="hover:text-text transition-colors">
          Datenschutz
        </a>
      </footer>

      {/* ── Overlays ── */}
      <StickyCta />
      <ExitIntent />
      <CookieConsent />

      {/* Spacer for sticky mobile CTA */}
      <div className="h-20 md:hidden" />
    </main>
  );
}
