/**
 * Receives every enquiry form on the site and forwards it to Privyr.
 *
 * The Privyr webhook URL carries an account token, and this repository is
 * public, so it lives only in the PRIVYR_WEBHOOK_URL environment variable
 * (Vercel project settings, and .env.local for development). It is never sent
 * to the browser.
 *
 * Until that variable is set, leads fall back to the old Formspree form so
 * none are lost.
 */

const FORMSPREE_FALLBACK = "https://formspree.io/f/xrpzpeap";

/** Fields that become Privyr's own name/phone/email, or are internal only. */
const CORE_FIELDS = new Set(["name", "phone", "email", "company", "_subject", "consent"]);

/** Readable labels for the source shown in Privyr. */
const SOURCE_LABELS: Record<string, string> = {
  "oberoi-sky-city-owners": "Website: Oberoi Sky City owners",
};

function clean(value: FormDataEntryValue | null, max = 500) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** 10-digit Indian mobile → +91XXXXXXXXXX; anything else is kept as typed. */
function normalisePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return raw;
}

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot filled: a bot. Report success and drop it.
  if (clean(fd.get("company"))) return Response.json({ ok: true });

  const name = clean(fd.get("name"), 120);
  const phone = clean(fd.get("phone"), 30);
  if (!name || phone.replace(/\D/g, "").length < 10) {
    return Response.json(
      { ok: false, error: "Please enter your name and a 10-digit mobile number." },
      { status: 400 },
    );
  }

  const webhook = process.env.PRIVYR_WEBHOOK_URL;
  if (!webhook) {
    // Not configured yet: keep leads flowing through the old form.
    const res = await fetch(FORMSPREE_FALLBACK, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fd,
    });
    return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  }

  const otherFields: Record<string, string> = {};
  for (const [key, value] of fd.entries()) {
    if (CORE_FIELDS.has(key)) continue;
    const v = clean(value);
    if (v) otherFields[key] = v;
  }
  if (fd.get("consent")) otherFields.consent = "Agreed to be contacted";

  const source = clean(fd.get("source"), 80);
  const payload = {
    name,
    phone: normalisePhone(phone),
    email: clean(fd.get("email"), 200) || undefined,
    source: SOURCE_LABELS[source] ?? `Website: ${source || "enquiry form"}`,
    notes: clean(fd.get("_subject"), 300) || undefined,
    other_fields: otherFields,
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("Privyr webhook failed", res.status, await res.text().catch(() => ""));
      return Response.json({ ok: false }, { status: 502 });
    }
  } catch (err) {
    console.error("Privyr webhook error", err);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
