
import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Loader2, ShieldAlert } from "lucide-react";
import InboxMessage from "@/components/admin/InboxMessage";
import { listContactMessages, updateContactMessage, deleteContactMessage } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/admin/inbox")({
  head: () => ({
    meta: [{ title: "Inbox — Tharun Aadhithya" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminInboxPage,
});

const FILTERS = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "read", label: "Read" },
  { key: "archived", label: "Archived" },
];

function AdminInboxPage() {
  const { user } = Route.useRouteContext();
  const isAdmin = user?.role === "admin";

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const rows = await listContactMessages();
      setMessages(rows || []);
    } catch {
      setError("Messages could not be loaded. Refresh the page to try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  const handleStatus = async (message, status) => {
    setBusyId(message.id);
    setError("");
    try {
      await updateContactMessage({ data: { id: message.id, status } });
      await load();
    } catch {
      setError("That message could not be updated.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (message) => {
    if (!window.confirm("Delete this message? This cannot be undone.")) return;
    setBusyId(message.id);
    setError("");
    try {
      await deleteContactMessage({ data: { id: message.id } });
      await load();
    } catch {
      setError("That message could not be deleted.");
    } finally {
      setBusyId(null);
    }
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07080D] px-6">
        <div className="max-w-md rounded-2xl border border-white/[0.1] bg-[#0b0c12] p-8 text-center">
          <ShieldAlert className="mx-auto h-8 w-8 text-[#f0b955]" aria-hidden="true" />
          <h1 className="mt-5 font-display text-2xl text-foreground">Admins only</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Contact messages are private to the site owner.
          </p>
          <Link to="/" className="btn btn-ghost mt-7 !min-h-[44px]">
            Back to the site
          </Link>
        </div>
      </div>
    );
  }

  const newCount = messages.filter((message) => (message.status || "new") === "new").length;
  const shown = filter === "all" ? messages : messages.filter((m) => (m.status || "new") === filter);

  return (
    <div className="min-h-screen bg-[#07080D]">
      <header className="border-b border-white/[0.07]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              Back to the site
            </Link>
            <h1 className="mt-3 font-display text-3xl tracking-tight text-foreground">
              Inbox
              {newCount > 0 && (
                <span className="ml-3 align-middle font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#a9c1ff]">
                  {newCount} new
                </span>
              )}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Messages submitted through the contact form. Only administrators can read them.
            </p>
          </div>
          <Link
            to="/admin/projects"
            className="btn btn-ghost !min-h-[44px]"
          >
            Manage projects
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {error && (
          <p
            role="alert"
            className="mb-6 rounded-lg border border-[#f0556b]/30 bg-[#f0556b]/10 p-4 text-sm text-[#ffb3bd]"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-[#3D7BFF]/60 text-foreground"
                    : "border-white/[0.12] text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-3">
          {loading ? (
            <div className="flex items-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Loading messages
            </div>
          ) : shown.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/[0.12] p-10 text-center">
              <p className="text-sm text-muted-foreground">
                {messages.length === 0
                  ? "No messages yet. Submissions from the contact form appear here."
                  : "Nothing in this filter."}
              </p>
            </div>
          ) : (
            shown.map((message) => (
              <InboxMessage
                key={message.id}
                message={message}
                busy={busyId === message.id}
                onStatus={handleStatus}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}