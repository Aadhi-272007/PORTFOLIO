import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitContactMessage } from "@/lib/server-fns";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  company_website: "",
};

const FIELDS = [
  { name: "name", label: "Your name", type: "text", placeholder: "AADHI", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
  { name: "phone", label: "Phone number (optional)", type: "tel", placeholder: "+91 98765 43210", autoComplete: "tel" },
  { name: "subject", label: "Subject", type: "text", placeholder: "AI dashboard for a small business", autoComplete: "off" },
];

function validateField(field, value) {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      if (!trimmed) return "Please tell me your name.";
      if (trimmed.length < 2) return "That name looks a little short.";
      return "";
    case "email":
      if (!trimmed) return "I need an email address to reply to.";
      if (!EMAIL_PATTERN.test(trimmed)) return "That email does not look right.";
      return "";
    case "subject":
      if (!trimmed) return "Give your message a subject.";
      if (trimmed.length < 3) return "A few more characters, please.";
      return "";
    case "message":
      if (!trimmed) return "Tell me what you have in mind.";
      if (trimmed.length < 20) return `A little more detail helps (${20 - trimmed.length} more characters).`;
      return "";
    default:
      return "";
  }
}

export default function ContactForm() {
  const submit = useServerFn(submitContactMessage);
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    FIELDS.forEach(({ name }) => {
      nextErrors[name] = validateField(name, values[name]);
    });
    nextErrors.message = validateField("message", values.message);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = Object.keys(nextErrors).find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const result = await submit({ data: values });
      if (!result || result.ok !== true) {
        setServerError(result?.message || "");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <Reveal dir="none" className="glass rounded-2xl p-8 sm:p-12">
        <CheckCircle2 className="h-10 w-10 text-[#3D7BFF]" aria-hidden="true" />
        <h2 className="mt-7 font-display text-3xl text-foreground">Message received.</h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          Your message is saved in this site&apos;s inbox. I read them myself and reply to the
          address you gave, usually within a few days. If it is urgent, message me on{" "}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="text-foreground underline decoration-white/30 underline-offset-4"
          >
            LinkedIn
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(INITIAL);
            setErrors({});
            setTouched({});
            setStatus("idle");
          }}
          className="btn btn-ghost mt-9"
        >
          Send another message
        </button>
      </Reveal>
    );
  }

  return (
    <Reveal dir="up" className="glass rounded-2xl p-7 sm:p-10">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-7 sm:grid-cols-2">
          {FIELDS.map((field) => {
            const error = errors[field.name];
            const isWide = field.name === "subject";
            return (
              <div key={field.name} className={isWide ? "sm:col-span-2" : ""}>
                <label
                  htmlFor={`contact-${field.name}`}
                  className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground"
                >
                  {field.label}
                </label>
                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={error ? "true" : "false"}
                  aria-describedby={error ? `error-${field.name}` : undefined}
                  className="field mt-2"
                />
                {error && (
                  <p
                    id={`error-${field.name}`}
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-[#f0556b]"
                  >
                    <AlertCircle className="h-3 w-3" aria-hidden="true" />
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7">
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="contact-message"
              className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground"
            >
              Message
            </label>
            <span className="font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground/60">
              {values.message.trim().length} / 20 min
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="What are you building, and what would you like help with?"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "error-message" : undefined}
            className="field mt-2 resize-none"
          />
          {errors.message && (
            <p
              id="error-message"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs text-[#f0556b]"
            >
              <AlertCircle className="h-3 w-3" aria-hidden="true" />
              {errors.message}
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="company_website">Company website</label>
          <input
            id="company_website"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={values.company_website}
            onChange={handleChange}
          />
        </div>

        {status === "error" && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-2 rounded-lg border border-[#f0556b]/30 bg-[#f0556b]/10 p-4 text-sm text-[#ffb3bd]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {serverError ||
              "The message could not be saved. Please try again, or reach me on LinkedIn while I look into it."}
          </p>
        )}

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn btn-solid disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending
              </>
            ) : (
              <>
                Send message
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
          <p className="max-w-[26ch] font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground/70">
            Saved to this site&apos;s inbox, read by me
          </p>
        </div>
      </form>
    </Reveal>
  );
}
