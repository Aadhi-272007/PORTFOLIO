export default function SectionHeading({ eyebrow, title, description, action, className = "" }) {
  return (
    <div
      className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#3D7BFF] to-[#8B6CFF]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className="h2 text-foreground">{title}</h2>
        {description && <p className="lead mt-6">{description}</p>}
      </div>
      {action}
    </div>
  );
}