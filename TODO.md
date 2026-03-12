# Offene Punkte — Lead Magnet Funnel (Kostenlose Analyse)

## Pflicht (vor Go-Live)

- [ ] E-Mail-Backend: RESEND_API_KEY oder BREVO_API_KEY in .env eintragen → `src/app/api/lead/route.ts` Kommentare entfernen
- [ ] Double Opt-In: Token-Generierung und Validierung in `src/app/api/lead/route.ts` + `src/app/confirm/page.tsx`
- [ ] Impressum: Echte Firmendaten in `src/app/impressum/page.tsx` eintragen
- [ ] Datenschutz: Vollständige Datenschutzerklärung in `src/app/datenschutz/page.tsx`

## Optional (nach Go-Live)

- [ ] CRM: API-Key in .env (PIPEDRIVE_API_KEY oder HUBSPOT_ACCESS_TOKEN) → Kommentare in `src/app/api/lead/route.ts` entfernen
- [ ] Webhook: WEBHOOK_URL in .env eintragen (Zapier/Make)
- [ ] Terminbuchung: NEXT_PUBLIC_CALENDLY_URL in .env eintragen
- [ ] Tracking: GA_ID, META_PIXEL_ID, GOOGLE_ADS_ID in .env (nach Cookie-Consent!)
- [ ] Heatmap: NEXT_PUBLIC_CLARITY_ID in .env eintragen
- [ ] OTO-Seite: Angebot + Preis anpassen in `src/app/oto/page.tsx`
- [ ] OTO Kaufen-Seite: Zahlungsabwicklung in `src/app/oto/kaufen/page.tsx` erstellen

## Inhalt anpassen

- [ ] Headlines + Texte auf Zielgruppe (KMU-Inhaber) feintunen → `src/app/page.tsx`
- [ ] Testimonials mit echten Kundenstimmen ersetzen → `src/components/SocialProof.tsx`
- [ ] Domain + Brand-Name in .env setzen
