'use client';

export function StickyCta() {
  function scrollToForm() {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-bg/90 backdrop-blur-sm border-t border-dark-border md:hidden z-40">
      <button
        onClick={scrollToForm}
        className="w-full py-3.5 bg-accent text-bg font-bold rounded-xl text-lg cursor-pointer"
        data-event="cta_clicked"
        data-variant="sticky-mobile"
      >
        Kostenlose Analyse anfordern &rarr;
      </button>
    </div>
  );
}
