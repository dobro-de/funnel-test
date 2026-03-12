// TODO: CRM — wird später konfiguriert
// Anleitung: PIPEDRIVE_API_KEY und PIPEDRIVE_DOMAIN in .env eintragen

export async function addLeadToPipedrive({
  name,
  email,
  source,
}: {
  name?: string;
  email: string;
  source: string;
}) {
  const base = `https://${process.env.PIPEDRIVE_DOMAIN}/api/v1`;
  const token = process.env.PIPEDRIVE_API_KEY;

  // Person anlegen
  const person = await fetch(`${base}/persons?api_token=${token}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: name || email,
      email: [{ value: email, primary: true }],
    }),
  }).then((r) => r.json());

  // Lead anlegen
  await fetch(`${base}/leads?api_token=${token}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `${email} — ${source}`,
      person_id: person.data.id,
    }),
  });
}
