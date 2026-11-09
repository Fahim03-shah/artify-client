export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

export function formatPrice(value) {
  if (value === null || value === undefined || value === '') return '';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export function formatCount(value) {
  return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value ?? 0);
}
