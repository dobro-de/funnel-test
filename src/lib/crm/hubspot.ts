// TODO: CRM — wird später konfiguriert
// Anleitung: HUBSPOT_ACCESS_TOKEN in .env eintragen

export async function addLeadToHubSpot({
  name,
  email,
  source,
}: {
  name?: string;
  email: string;
  source: string;
}) {
  await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      properties: {
        email,
        firstname: name || '',
        hs_lead_status: 'NEW',
        lead_source: source,
      },
    }),
  });
}
