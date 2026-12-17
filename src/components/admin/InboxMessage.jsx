import { Archive, ArchiveRestore, Mail, MailOpen, Trash2 } from "lucide-react";

const STATUS_STYLE = {
  new: "border-[#3D7BFF]/40 text-[#a9c1ff]",
  read: "border-[#f0b955]/40 text-[#f0b955]",
  archived: "border-white/12 text-muted-foreground",
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

export default function InboxMessage({ message, busy, onStatus, onDelete }) {
  const status = message.status || "new";

  return (
    <article className="rounded-xl border border-white/[0.09] bg-[#0b0c12] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-display text-base text-foreground">
            {message.subject || "(no subject)"}
          </h3>
          <p className="mt-1 truncate text-xs text-muted-foreground">
            {message.name}
            {message.email ? ` · ${message.email}` : ""}
            {message.phone ? ` · ${message.phone}` : ""}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] ${
              STATUS_STYLE[status] || STATUS_STYLE.new
            }`}
          >
            {status}
          </span>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted-foreground/70">
            {formatDate(message.created_date)}
          </span>
        </div>
      </div>

      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
        {message.message}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {message.email && (
          <a
            href={`mailto:${message.email}?subject=${encodeURIComponent(
              `Re: ${message.subject || "Your message"}`
            )}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-[#3D7BFF]/60"
          >
            <Mail className="h-3 w-3" aria-hidden="true" />
            Reply
          </a>
        )}
        {status !== "read" && (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus(message, "read")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-[#3D7BFF]/60 disabled:opacity-50"
          >
            <MailOpen className="h-3 w-3" aria-hidden="true" />
            Mark read
          </button>
        )}
        {status === "archived" ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus(message, "read")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-[#3D7BFF]/60 disabled:opacity-50"
          >
            <ArchiveRestore className="h-3 w-3" aria-hidden="true" />
            Restore
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus(message, "archived")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
          >
            <Archive className="h-3 w-3" aria-hidden="true" />
            Archive
          </button>
        )}
        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(message)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#f0556b]/30 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#ffb3bd] transition-colors hover:border-[#f0556b]/70 disabled:opacity-50"
        >
          <Trash2 className="h-3 w-3" aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}