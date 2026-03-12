import { NextResponse } from 'next/server';
// TODO: E-Mail-Backend — wird später konfiguriert
// import { Resend } from 'resend';
// const resend = new Resend(process.env.RESEND_API_KEY);

// TODO: CRM — wird später konfiguriert
// import { addLeadToPipedrive } from '@/lib/crm/pipedrive';
// import { addLeadToHubSpot } from '@/lib/crm/hubspot';

import { fireWebhook } from '@/lib/webhook';

export async function POST(req: Request) {
  try {
    const { email, source } = await req.json();

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'E-Mail ist erforderlich' }, { status: 400 });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Ungültige E-Mail-Adresse' }, { status: 400 });
    }

    // TODO: E-Mail-Backend — Double Opt-In Mail senden
    // Anleitung: RESEND_API_KEY oder BREVO_API_KEY in .env eintragen, dann:
    // await resend.emails.send({
    //   from: `${process.env.BRAND_NAME} <noreply@${process.env.DOMAIN}>`,
    //   to: email,
    //   subject: 'Bitte bestätigen Sie Ihre E-Mail',
    //   html: `<p>Bitte bestätigen Sie:</p>
    //          <a href="https://${process.env.DOMAIN}/confirm?token=[TOKEN]">E-Mail bestätigen</a>`,
    // });

    // TODO: Team-Benachrichtigung
    // await resend.emails.send({
    //   from: `Funnel <noreply@${process.env.DOMAIN}>`,
    //   to: process.env.TEAM_EMAIL!,
    //   subject: `Neuer Lead: ${email} (${source})`,
    //   html: `<p>Neuer Lead über ${source}: ${email}</p>`,
    // });

    // TODO: CRM — wird später konfiguriert
    // if (process.env.PIPEDRIVE_API_KEY) {
    //   await addLeadToPipedrive({ email, source });
    // }
    // if (process.env.HUBSPOT_ACCESS_TOKEN) {
    //   await addLeadToHubSpot({ email, source });
    // }

    // Webhook (Zapier / Make) — fires if WEBHOOK_URL is set
    await fireWebhook({ email, source, funnel: process.env.BRAND_NAME || 'lead-funnel' });

    console.log(`[Lead] ${email} via ${source}`);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[Lead API Error]', error);
    return NextResponse.json({ error: 'Interner Fehler' }, { status: 500 });
  }
}
