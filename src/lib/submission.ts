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

export type SheetSubmissionResult = {
  mode: "sheets" | "email_fallback";
};

export async function submitToGoogleSheet(
  webhookUrl: string | undefined,
  payload: Record<string, unknown>
): Promise<SheetSubmissionResult> {
  const url = (webhookUrl || "").trim();
  if (!url) {
    return { mode: "email_fallback" };
  }

  // Use text/plain to avoid CORS preflight failures on Google Apps Script Web Apps
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      `Google Sheet submission failed (HTTP ${response.status}). Please try again or use email below.`
    );
  }

  return { mode: "sheets" };
}
