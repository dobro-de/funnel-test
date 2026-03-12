export function getVariant(): 'A' | 'B' {
  if (typeof window === 'undefined') return 'A';

  const params = new URLSearchParams(window.location.search);
  const paramVariant = params.get('v');
  if (paramVariant === 'A' || paramVariant === 'B') return paramVariant;

  const stored = document.cookie.match(/variant=([AB])/)?.[1];
  if (stored) return stored as 'A' | 'B';

  const v = Math.random() > 0.5 ? 'B' : 'A';
  document.cookie = `variant=${v};max-age=${60 * 60 * 24 * 30};path=/`;
  return v;
}
