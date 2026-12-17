import {
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import {
  getCookie,
  setCookie,
  deleteCookie,
  getRequest,
} from "@tanstack/react-start/server";
import { ensureSchema, getDb } from "@/lib/db.server";

const COOKIE = "tharun_admin_session";
const SESSION_DAYS = 7;
const SESSION_MS = SESSION_DAYS * 24 * 60 * 60 * 1000;

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function verifyPassword(password) {
  const stored = process.env.ADMIN_PASSWORD_HASH || "";
  const [salt, expected] = stored.split(":");

  // scrypt output may be 32 or 64 bytes, represented by 64 or 128 hex characters.
  if (!salt || !expected || !/^(?:[a-f0-9]{64}|[a-f0-9]{128})$/i.test(expected)) {
    return false;
  }

  try {
    const expectedBuffer = Buffer.from(expected, "hex");
    const actual = scryptSync(password, salt, expectedBuffer.length);

    return (
      expectedBuffer.length === actual.length &&
      timingSafeEqual(actual, expectedBuffer)
    );
  } catch {
    return false;
  }
}

function cookieOptions() {
  let request;

  try {
    request = getRequest();
  } catch {
    request = null;
  }

  const secure =
    request?.url?.startsWith("https:") ||
    request?.headers?.get("x-forwarded-proto") === "https";

  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: Boolean(secure),
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  };
}

export async function getAdminSession() {
  await ensureSchema();

  const token = getCookie(COOKIE);
  if (!token) return null;

  const sql = getDb();
  const tokenHash = hashToken(token);

  const [session] = await sql`
    SELECT email, expires_at
    FROM admin_sessions
    WHERE token_hash = ${tokenHash}
    LIMIT 1
  `;

  if (!session || Number(session.expires_at) <= Date.now()) {
    await sql`DELETE FROM admin_sessions WHERE token_hash = ${tokenHash}`;
    deleteCookie(COOKIE, { path: "/" });
    return null;
  }

  return { email: session.email, role: "admin" };
}

export async function requireAdmin() {
  const user = await getAdminSession();

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user;
}

export async function loginAdmin({ email, password }) {
  await ensureSchema();

  const sql = getDb();
  const normalizedEmail = email.trim().toLowerCase();
  const configuredEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;

  const [attempt] = await sql`
    INSERT INTO admin_login_attempts (email, window_start, count)
    VALUES (${normalizedEmail}, ${now}, 1)
    ON CONFLICT (email) DO UPDATE SET
      window_start = CASE
        WHEN ${now} - admin_login_attempts.window_start >= ${windowMs}
        THEN ${now}
        ELSE admin_login_attempts.window_start
      END,
      count = CASE
        WHEN ${now} - admin_login_attempts.window_start >= ${windowMs}
        THEN 1
        ELSE admin_login_attempts.count + 1
      END
    RETURNING count
  `;

  if (Number(attempt.count) > 8) {
    return {
      ok: false,
      message: "Too many attempts. Please try again in 15 minutes.",
    };
  }

  const passwordValid = verifyPassword(password);

  if (
    !configuredEmail ||
    normalizedEmail !== configuredEmail ||
    !passwordValid
  ) {
    return { ok: false, message: "Invalid email or password." };
  }

  await sql`
    DELETE FROM admin_login_attempts
    WHERE email = ${normalizedEmail}
  `;

  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const expiresAt = now + SESSION_MS;

  await sql`DELETE FROM admin_sessions WHERE expires_at <= ${now}`;

  await sql`
    INSERT INTO admin_sessions (token_hash, email, expires_at)
    VALUES (${tokenHash}, ${configuredEmail}, ${expiresAt})
  `;

  setCookie(COOKIE, token, cookieOptions());

  return {
    ok: true,
    user: { email: configuredEmail, role: "admin" },
  };
}

export async function logoutAdmin() {
  await ensureSchema();

  const token = getCookie(COOKIE);

  if (token) {
    await getDb()`
      DELETE FROM admin_sessions
      WHERE token_hash = ${hashToken(token)}
    `;
  }

  deleteCookie(COOKIE, { path: "/" });
  return { ok: true };
}
