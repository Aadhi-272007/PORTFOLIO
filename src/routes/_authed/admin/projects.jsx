
import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Loader2, Plus, ShieldAlert } from "lucide-react";
import ProjectForm from "@/components/admin/ProjectForm";
import ProjectAdminCard from "@/components/admin/ProjectAdminCard";
import {
  listManualProjects,
  createManualProject,
  updateManualProject,
  deleteManualProject,
} from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/admin/projects")({
  head: () => ({
    meta: [{ title: "Manage projects — Tharun Aadhithya" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminProjectsPage,
});

function AdminProjectsPage() {
  const { user } = Route.useRouteContext();
  const isAdmin = user?.role === "admin";

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const page = await listManualProjects({ data: { includeHidden: true } });
      setProjects(page);
    } catch {
      setError("Projects could not be loaded. Refresh the page to try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  const handleSave = async (values) => {
    setSaving(true);
    setError("");
    const payload = {
      title: values.title,
      description: values.description,
      category: values.category,
      tech_tags: values.tech_tags,
      preview_image: values.preview_image,
      live_url: values.live_url,
      live_url_verified: Boolean(values.live_url_verified),
      repo_url: values.repo_url,
      featured: Boolean(values.featured),
      visible: values.visible !== false,
      order: values.order,
    };
    try {
      if (editing?.id) {
        await updateManualProject({ data: { id: editing.id, patch: payload } });
      } else {
        await createManualProject({ data: payload });
      }
      setFormOpen(false);
      setEditing(null);
      await load();
    } catch {
      setError("The project could not be saved. Check the fields and try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (project, field) => {
    setBusyId(project.id);
    setError("");
    try {
      await updateManualProject({
        data: {
          id: project.id,
          patch: {
            [field]: field === "visible" ? project.visible === false : !project.featured,
          },
        },
      });
      await load();
    } catch {
      setError("That change could not be saved.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) return;
    setBusyId(project.id);
    setError("");
    try {
      await deleteManualProject({ data: { id: project.id } });
      await load();
    } catch {
      setError("The project could not be deleted.");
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
            You are signed in as {user?.email || "a user"} without admin rights. Ask the app
            owner to change your role in App Users.
          </p>
          <Link to="/" className="btn btn-ghost mt-7 !min-h-[44px]">
            Back to the site
          </Link>
        </div>
      </div>
    );
  }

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
              Manage projects
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Add and organise manual projects. GitHub repositories are always fetched live
              and are never modified here.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/admin/inbox" className="btn btn-ghost !min-h-[44px]">
              Inbox
            </Link>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setFormOpen(true);
              }}
              className="btn btn-solid !min-h-[44px]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add project
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {error && (
          <p role="alert" className="mb-6 rounded-lg border border-[#f0556b]/30 bg-[#f0556b]/10 p-4 text-sm text-[#ffb3bd]">
            {error}
          </p>
        )}

        {formOpen && (
          <div className="mb-8">
            <ProjectForm
              key={editing?.id || "new"}
              project={editing}
              onSave={handleSave}
              onCancel={() => {
                setFormOpen(false);
                setEditing(null);
              }}
              saving={saving}
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg text-foreground">
            Manual projects{" "}
            <span className="ml-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
              {projects.length}
            </span>
          </h2>
          <Link
            to="/projects"
            className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            View public page
          </Link>
        </div>

        <div className="mt-5 space-y-3">
          {loading ? (
            <div className="flex items-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Loading projects
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/[0.12] p-10 text-center">
              <p className="text-sm text-muted-foreground">
                No manual projects yet. Everything on the projects page currently comes from
                GitHub.
              </p>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setFormOpen(true);
                }}
                className="btn btn-ghost mt-5 !min-h-[42px]"
              >
                Add the first project
              </button>
            </div>
          ) : (
            projects.map((project) => (
              <ProjectAdminCard
                key={project.id}
                project={project}
                busy={busyId === project.id}
                onEdit={(item) => {
                  setEditing(item);
                  setFormOpen(true);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}