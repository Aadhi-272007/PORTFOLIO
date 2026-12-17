import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Resend } from "resend";
import { getPortfolio } from "@/lib/github.server";
import { saveContactMessage } from "@/lib/contact.server";
import { ensureSchema, getDb } from "@/lib/db.server";
import {
  getAdminSession,
  requireAdmin,
  loginAdmin,
  logoutAdmin,
} from "@/lib/admin-auth.server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(200).regex(EMAIL_PATTERN),
  phone: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(20).max(4000),
  company_website: z.string().max(200).optional().default(""),
});

const idSchema = z.union([
  z.string().regex(/^[1-9]\d*$/),
  z.number().int().positive().transform((value) => String(value)),
]);

const safeUrl = z.string().trim().max(2048).refine(
  (value) => value === "" || /^https?:\/\/\S+$/i.test(value),
  "Use a valid HTTP or HTTPS URL."
);

const manualProjectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(4000),
  category: z.string().trim().min(1).max(80),
  tech_tags: z.array(z.string().trim().min(1).max(40)).max(12),
  preview_image: safeUrl,
  live_url: safeUrl,
  live_url_verified: z.boolean(),
  repo_url: safeUrl,
  featured: z.boolean(),
  visible: z.boolean(),
  order: z.number().int().min(-100000).max(100000),
});

function normalizeProject(row) {
  if (!row) return null;

  const dateValue = (value) => {
    if (!value) return null;
    return value instanceof Date ? value.toISOString() : String(value);
  };

  return {
    id: String(row.id),
    title: row.title,
    description: row.description,
    category: row.category,
    tech_tags: Array.isArray(row.tech_tags) ? row.tech_tags : [],
    preview_image: row.preview_image || "",
    live_url: row.live_url || "",
    live_url_verified: Boolean(row.live_url_verified),
    repo_url: row.repo_url || "",
    featured: Boolean(row.featured),
    visible: Boolean(row.visible),
    order: Number(row.order || 0),
    created_date: dateValue(row.created_date),
    updated_at: dateValue(row.updated_at),
  };
}

async function sendContactNotification(data) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to =
    process.env.CONTACT_TO_EMAIL ||
    process.env.ADMIN_EMAIL ||
    "tharun272007@gmail.com";

  if (!apiKey || !from || !to) return;

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `Portfolio contact: ${data.subject}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      "",
      data.message,
    ].join("\n"),
  });

  if (result.error) {
    throw new Error(result.error.message || "Email notification failed.");
  }
}

export const submitContactMessage = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    if (data.company_website) return { ok: true };

    const result = await saveContactMessage({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
    });

    if (result.ok) {
      try {
        await sendContactNotification(data);
      } catch (error) {
        console.error("Contact notification could not be sent:", error?.message);
      }
    }

    return result;
  });

export const getGitHubRepos = createServerFn({ method: "GET" })
  .validator(z.object({ force: z.boolean().optional() }).optional())
  .handler(({ data }) => getPortfolio({ force: Boolean(data?.force) }));

export const getCurrentAdmin = createServerFn({ method: "GET" })
  .handler(async () => getAdminSession());

export const adminLogin = createServerFn({ method: "POST" })
  .validator(z.object({
    email: z.string().trim().email().max(200),
    password: z.string().min(1).max(200),
  }))
  .handler(async ({ data }) => loginAdmin(data));

export const adminLogout = createServerFn({ method: "POST" })
  .handler(async () => logoutAdmin());

export const listContactMessages = createServerFn({ method: "GET" })
  .handler(async () => {
    await requireAdmin();
    await ensureSchema();

    return getDb()`
      SELECT
        id::text AS id,
        name,
        email,
        phone,
        subject,
        message,
        status,
        created_at AS created_date
      FROM contact_messages
      ORDER BY created_at DESC
      LIMIT 200
    `;
  });

export const updateContactMessage = createServerFn({ method: "POST" })
  .validator(z.object({
    id: idSchema,
    status: z.enum(["new", "read", "archived"]),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    await ensureSchema();

    const rows = await getDb()`
      UPDATE contact_messages
      SET status = ${data.status}
      WHERE id = ${data.id}
      RETURNING id
    `;

    if (!rows.length) throw new Error("Message not found");
    return { ok: true };
  });

export const deleteContactMessage = createServerFn({ method: "POST" })
  .validator(z.object({ id: idSchema }))
  .handler(async ({ data }) => {
    await requireAdmin();
    await ensureSchema();

    const rows = await getDb()`
      DELETE FROM contact_messages
      WHERE id = ${data.id}
      RETURNING id
    `;

    if (!rows.length) throw new Error("Message not found");
    return { ok: true };
  });

export const listManualProjects = createServerFn({ method: "GET" })
  .validator(z.object({ includeHidden: z.boolean().optional() }).optional())
  .handler(async ({ data }) => {
    if (data?.includeHidden) {
      await requireAdmin();
    }

    await ensureSchema();

    const rows = data?.includeHidden
      ? await getDb()`
          SELECT
            id::text AS id,
            title, description, category, tech_tags, preview_image,
            live_url, live_url_verified, repo_url, featured, visible,
            display_order AS "order",
            created_at AS created_date,
            updated_at
          FROM manual_projects
          ORDER BY display_order ASC, created_at DESC
        `
      : await getDb()`
          SELECT
            id::text AS id,
            title, description, category, tech_tags, preview_image,
            live_url, live_url_verified, repo_url, featured, visible,
            display_order AS "order",
            created_at AS created_date,
            updated_at
          FROM manual_projects
          WHERE visible = TRUE
          ORDER BY display_order ASC, created_at DESC
        `;

    return rows.map(normalizeProject);
  });

export const createManualProject = createServerFn({ method: "POST" })
  .validator(manualProjectSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    await ensureSchema();

    const rows = await getDb()`
      INSERT INTO manual_projects (
        title, description, category, tech_tags, preview_image,
        live_url, live_url_verified, repo_url, featured, visible,
        display_order
      )
      VALUES (
        ${data.title},
        ${data.description},
        ${data.category},
        ${data.tech_tags},
        ${data.preview_image},
        ${data.live_url},
        ${data.live_url_verified},
        ${data.repo_url},
        ${data.featured},
        ${data.visible},
        ${data.order}
      )
      RETURNING
        id::text AS id,
        title, description, category, tech_tags, preview_image,
        live_url, live_url_verified, repo_url, featured, visible,
        display_order AS "order",
        created_at AS created_date,
        updated_at
    `;

    return normalizeProject(rows[0]);
  });

export const updateManualProject = createServerFn({ method: "POST" })
  .validator(z.object({
    id: idSchema,
    patch: manualProjectSchema.partial(),
  }))
  .handler(async ({ data }) => {
    await requireAdmin();
    await ensureSchema();

    const sql = getDb();
    const existingRows = await sql`
      SELECT
        id::text AS id,
        title, description, category, tech_tags, preview_image,
        live_url, live_url_verified, repo_url, featured, visible,
        display_order AS "order",
        created_at AS created_date,
        updated_at
      FROM manual_projects
      WHERE id = ${data.id}
      LIMIT 1
    `;

    if (!existingRows.length) throw new Error("Project not found");

    const merged = manualProjectSchema.parse({
      ...normalizeProject(existingRows[0]),
      ...data.patch,
    });

    const rows = await sql`
      UPDATE manual_projects SET
        title = ${merged.title},
        description = ${merged.description},
        category = ${merged.category},
        tech_tags = ${merged.tech_tags},
        preview_image = ${merged.preview_image},
        live_url = ${merged.live_url},
        live_url_verified = ${merged.live_url_verified},
        repo_url = ${merged.repo_url},
        featured = ${merged.featured},
        visible = ${merged.visible},
        display_order = ${merged.order},
        updated_at = NOW()
      WHERE id = ${data.id}
      RETURNING
        id::text AS id,
        title, description, category, tech_tags, preview_image,
        live_url, live_url_verified, repo_url, featured, visible,
        display_order AS "order",
        created_at AS created_date,
        updated_at
    `;

    return normalizeProject(rows[0]);
  });

export const deleteManualProject = createServerFn({ method: "POST" })
  .validator(z.object({ id: idSchema }))
  .handler(async ({ data }) => {
    await requireAdmin();
    await ensureSchema();

    const rows = await getDb()`
      DELETE FROM manual_projects
      WHERE id = ${data.id}
      RETURNING id
    `;

    if (!rows.length) throw new Error("Project not found");
    return { ok: true };
  });
