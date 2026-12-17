
import { useState } from "react";
import { upload } from "@vercel/blob/client";
import { Image as ImageIcon, Loader2, Upload, X } from "lucide-react";
import { Image } from "@/components/ui/image";

import { CATEGORIES } from "@/lib/github-categories";

const EMPTY = {
  title: "",
  description: "",
  category: "other",
  preview_image: "",
  live_url: "",
  live_url_verified: false,
  repo_url: "",
  featured: false,
  visible: true,
  order: 0,
};

const inputClass =
  "h-11 w-full rounded-lg border border-white/[0.12] bg-[#0b0c12] px-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors duration-300 focus:border-[#3D7BFF] focus:outline-none";

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export default function ProjectForm({ project, onSave, onCancel, saving }) {
  const [values, setValues] = useState(() => ({ ...EMPTY, ...(project || {}) }));
  const [tagsInput, setTagsInput] = useState((project?.tech_tags || []).join(", "));
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const update = (patch) => setValues((prev) => ({ ...prev, ...patch }));

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setUploadError("Use a JPG, PNG, WebP or GIF image.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setUploadError("That image is larger than 5 MB. Compress it and try again.");
      event.target.value = "";
      return;
    }
    setUploading(true);
    setUploadError("");
    try {
      const blob = await upload(`projects/${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/blob-upload",
      });
      update({ preview_image: blob.url });
    } catch {
      setUploadError("The image could not be uploaded. Try a smaller file.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (values.title.trim().length < 2) next.title = "Give the project a title.";
    if (values.description.trim().length < 10)
      next.description = "Add a short description of at least 10 characters.";
    if (values.live_url.trim() && !/^https?:\/\//i.test(values.live_url.trim()))
      next.live_url = "Use a full URL starting with https://";
    if (values.live_url_verified && !values.live_url.trim())
      next.live_url = "Add the URL you verified, or untick the verification box.";
    if (values.repo_url.trim() && !/^https?:\/\//i.test(values.repo_url.trim()))
      next.repo_url = "Use a full URL starting with https://";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSave({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      live_url: values.live_url.trim(),
      repo_url: values.repo_url.trim(),
      order: Number(values.order) || 0,
      tech_tags: tagsInput
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .slice(0, 12),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/[0.1] bg-[#0b0c12] p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl text-foreground">
            {project ? "Edit project" : "Add a project"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manual projects are stored in the app database and never change your GitHub
            repositories.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close form"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/12 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="project-title" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Title
          </label>
          <input
            id="project-title"
            value={values.title}
            onChange={(event) => update({ title: event.target.value })}
            placeholder="One-Pay"
            className={`mt-2 ${inputClass}`}
            aria-invalid={errors.title ? "true" : "false"}
          />
          {errors.title && <p className="mt-2 text-xs text-[#f0556b]">{errors.title}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="project-description" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Description
          </label>
          <textarea
            id="project-description"
            rows={4}
            value={values.description}
            onChange={(event) => update({ description: event.target.value })}
            placeholder="What the project does and why it exists."
            className="mt-2 w-full resize-none rounded-lg border border-white/[0.12] bg-[#0b0c12] p-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-[#3D7BFF] focus:outline-none"
            aria-invalid={errors.description ? "true" : "false"}
          />
          {errors.description && (
            <p className="mt-2 text-xs text-[#f0556b]">{errors.description}</p>
          )}
        </div>

        <div>
          <label htmlFor="project-category" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Category
          </label>
          <select
            id="project-category"
            value={values.category}
            onChange={(event) => update({ category: event.target.value })}
            className={`mt-2 ${inputClass}`}
          >
            {CATEGORIES.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="project-order" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Display order
          </label>
          <input
            id="project-order"
            type="number"
            value={values.order}
            onChange={(event) => update({ order: event.target.value })}
            className={`mt-2 ${inputClass}`}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="project-tags" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Technology tags (comma separated)
          </label>
          <input
            id="project-tags"
            value={tagsInput}
            onChange={(event) => setTagsInput(event.target.value)}
            placeholder="React, Node.js, PostgreSQL"
            className={`mt-2 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="project-repo" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            GitHub repository URL
          </label>
          <input
            id="project-repo"
            value={values.repo_url}
            onChange={(event) => update({ repo_url: event.target.value })}
            placeholder="https://github.com/..."
            className={`mt-2 ${inputClass}`}
            aria-invalid={errors.repo_url ? "true" : "false"}
          />
          {errors.repo_url && <p className="mt-2 text-xs text-[#f0556b]">{errors.repo_url}</p>}
          <p className="mt-2 text-[0.7rem] leading-relaxed text-muted-foreground/70">
            Linking a repository replaces that repository&apos;s plain card with this richer
            entry, so nothing appears twice.
          </p>
        </div>

        <div>
          <label htmlFor="project-live" className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Live demo URL
          </label>
          <input
            id="project-live"
            value={values.live_url}
            onChange={(event) => update({ live_url: event.target.value })}
            placeholder="https://..."
            className={`mt-2 ${inputClass}`}
            aria-invalid={errors.live_url ? "true" : "false"}
          />
          {errors.live_url && <p className="mt-2 text-xs text-[#f0556b]">{errors.live_url}</p>}
          <label className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-foreground">
            <input
              type="checkbox"
              checked={Boolean(values.live_url_verified)}
              onChange={(event) => update({ live_url_verified: event.target.checked })}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#3D7BFF]"
            />
            I opened this URL and it loads a working deployment
          </label>
          <p className="mt-2 text-[0.7rem] leading-relaxed text-muted-foreground/70">
            Only verified URLs are labelled &ldquo;Live demo&rdquo;. An unverified URL is shown as
            &ldquo;Project site&rdquo;.
          </p>
        </div>

        <div className="sm:col-span-2">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
            Preview image
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.14] px-4 font-heading text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-[#3D7BFF]/60">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="h-4 w-4" aria-hidden="true" />
              )}
              {uploading ? "Uploading" : "Upload image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
                disabled={uploading}
                className="sr-only"
              />
            </label>
            {values.preview_image ? (
              <div className="flex items-center gap-3">
                <Image
                  src={values.preview_image}
                  alt="Project preview"
                  className="h-11 w-16 rounded-md border border-white/10 object-cover"
                  fittingType="fill"
                />
                <button
                  type="button"
                  onClick={() => update({ preview_image: "" })}
                  className="inline-flex items-center gap-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Remove
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs text-muted-foreground/70">
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Optional. Without one, an abstract visual is used.
              </span>
            )}
          </div>
          {uploadError && <p className="mt-2 text-xs text-[#f0556b]">{uploadError}</p>}
          <p className="mt-2 text-[0.7rem] text-muted-foreground/70">
            Uploaded images are stored publicly (anyone with the link can open them).
          </p>
        </div>

        <label className="flex items-center gap-3 text-sm text-foreground">
          <input
            type="checkbox"
            checked={Boolean(values.featured)}
            onChange={(event) => update({ featured: event.target.checked })}
            className="h-4 w-4 accent-[#3D7BFF]"
          />
          Feature on the homepage
        </label>

        <label className="flex items-center gap-3 text-sm text-foreground">
          <input
            type="checkbox"
            checked={values.visible !== false}
            onChange={(event) => update({ visible: event.target.checked })}
            className="h-4 w-4 accent-[#3D7BFF]"
          />
          Visible on the projects page
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={saving} className="btn btn-solid !min-h-[44px] disabled:opacity-60">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {project ? "Save changes" : "Add project"}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-ghost !min-h-[44px]">
          Cancel
        </button>
      </div>
    </form>
  );
}