export type ContactSubmission = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

type GoogleFormConfig = {
  actionUrl: string;
  fields: { email: string; name: string; topic: string; message: string };
};

function field(input: Record<string, unknown>, key: string, max: number): string | null {
  const value = typeof input[key] === "string" ? input[key].trim() : "";
  return value && value.length <= max ? value : null;
}

export function readContactSubmission(value: unknown): ContactSubmission | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (input.website || input.company) return null;
  const email = field(input, "email", 254);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;

  if (input.kind === "participation") {
    if (input.consent !== true) return null;
    const limits = { artistName: 200, realName: 200, social: 500, city: 200, role: 100, intro: 3000, motivation: 3000 };
    const values: Record<string, string> = {};
    for (const [key, limit] of Object.entries(limits)) {
      const text = field(input, key, limit);
      if (!text) return null;
      values[key] = text;
    }
    const musicLink = typeof input.musicLink === "string" ? input.musicLink.trim() : "";
    if (musicLink.length > 1000) return null;
    return {
      name: values.realName,
      email,
      topic: "Συμμετοχή / Participation",
      message: [
        `Artist: ${values.artistName}`,
        `Name: ${values.realName}`,
        `Email: ${email}`,
        `Social: ${values.social}`,
        `City: ${values.city}`,
        `Role: ${values.role}`,
        ...(musicLink ? [`Music: ${musicLink}`] : []),
        "", "Introduction:", values.intro,
        "", "Motivation:", values.motivation
      ].join("\n")
    };
  }

  if (input.kind !== "contact") return null;
  const name = field(input, "name", 200);
  const message = field(input, "message", 6000);
  const topic = typeof input.topic === "string" ? input.topic.trim() : "";
  if (!name || !message || topic.length > 200) return null;
  return { name, email, topic: topic || "General inquiry", message };
}

export function hasSubmissionConfirmation(html: string): boolean {
  // Validation pages can contain the confirmation wording in their scripts.
  // Only accept visible confirmation text on a page without the input form.
  if (/<form\b[^>]*(?:formResponse|mG61Hd)/i.test(html)) return false;
  const visibleText = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;|&#xA0;/gi, " ")
    .replace(/\s+/g, " ")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return visibleText.includes("your response has been recorded") ||
    visibleText.includes("η απαντηση σας εχει καταγραφει") ||
    visibleText.includes("η απαντηση σας καταγραφηκε");
}

export async function deliverContactSubmission(
  submission: ContactSubmission,
  config: GoogleFormConfig,
  fetcher: typeof fetch = fetch
): Promise<boolean> {
  const url = new URL(config.actionUrl);
  url.searchParams.set("hl", "en");
  const payload = new URLSearchParams();
  payload.set(config.fields.email, submission.email);
  payload.set(config.fields.name, submission.name);
  payload.set(config.fields.topic, submission.topic);
  payload.set(config.fields.message, submission.message);
  payload.set("fvv", "1");
  payload.set("pageHistory", "0");
  const response = await fetcher(url, {
    method: "POST",
    headers: { "Accept-Language": "en-US,en;q=0.9" },
    body: payload,
    cache: "no-store",
    signal: AbortSignal.timeout(15000)
  });
  return response.ok && hasSubmissionConfirmation(await response.text());
}
