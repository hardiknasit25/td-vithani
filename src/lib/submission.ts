export function generateClientReference(prefix: string): string {
  const year = new Date().getFullYear();
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${year}-${randomPart}`;
}

export function buildMailtoUrl(
  toEmail: string,
  subject: string,
  body: string
): string {
  return `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
