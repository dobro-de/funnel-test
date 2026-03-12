export async function fireWebhook(payload: Record<string, unknown>) {
  if (!process.env.WEBHOOK_URL) return;

  try {
    await fetch(process.env.WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, timestamp: new Date().toISOString() }),
    });
  } catch (error) {
    console.error('[Webhook Error]', error);
  }
}
