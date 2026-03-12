// COUNTDOWN_DEADLINE aus .env, z.B. "2026-04-01T23:59:59Z"
// Leer = rolling 48h (Cookie-basiert, pro Besucher)
export function getDeadline(): Date {
  if (process.env.COUNTDOWN_DEADLINE) return new Date(process.env.COUNTDOWN_DEADLINE);
  return new Date(Date.now() + 48 * 60 * 60 * 1000);
}
