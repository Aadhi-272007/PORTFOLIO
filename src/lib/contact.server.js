import { getRequest } from "@tanstack/react-start/server";
import { ensureSchema, getDb } from "@/lib/db.server";

export const CONTACT_LIMIT = { max: 4, windowMs: 10 * 60 * 1000 };

function hashKey(value) {
  const input = `tharun-contact:${value}`;
  let hash = 2166136261;

  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(36);
}

export function callerKey() {
  let request;

  try {
    request = getRequest();
  } catch {
    request = null;
  }

  const forwarded =
    request?.headers?.get("x-forwarded-for") ||
    request?.headers?.get("x-real-ip") ||
    request?.headers?.get("cf-connecting-ip") ||
    "";

  const ip = forwarded.split(",")[0].trim();
  return hashKey(ip || "unknown");
}

export async function saveContactMessage(data, key = callerKey()) {
  await ensureSchema();

  const sql = getDb();
  const now = Date.now();

  const [record] = await sql`
    INSERT INTO contact_throttle (key, window_start, count)
    VALUES (${key}, ${now}, 1)
    ON CONFLICT (key) DO UPDATE SET
      window_start = CASE
        WHEN ${now} - contact_throttle.window_start >= ${CONTACT_LIMIT.windowMs}
        THEN ${now}
        ELSE contact_throttle.window_start
      END,
      count = CASE
        WHEN ${now} - contact_throttle.window_start >= ${CONTACT_LIMIT.windowMs}
        THEN 1
        ELSE contact_throttle.count + 1
      END
    RETURNING window_start, count
  `;

  if (Number(record.count) > CONTACT_LIMIT.max) {
    const retryMinutes = Math.max(
      1,
      Math.ceil(
        (Number(record.window_start) + CONTACT_LIMIT.windowMs - now) / 60000
      )
    );

    return {
      ok: false,
      code: "rate_limited",
      message: `Too many messages from this connection. Please try again in about ${retryMinutes} minute${retryMinutes === 1 ? "" : "s"}.`,
    };
  }

  await sql`
    INSERT INTO contact_messages
      (name, email, phone, subject, message, status)
    VALUES (
      ${data.name},
      ${data.email},
      ${data.phone || ""},
      ${data.subject},
      ${data.message},
      'new'
    )
  `;

  return { ok: true };
}
