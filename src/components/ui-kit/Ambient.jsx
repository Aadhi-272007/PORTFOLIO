export default function Ambient({ className = "", grid = true }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_-10%,rgba(61,123,255,0.2),transparent_55%),radial-gradient(ellipse_at_88%_12%,rgba(139,108,255,0.14),transparent_52%)]" />
      {grid && (
        <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,rgba(245,244,248,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,244,248,0.16)_1px,transparent_1px)] [background-size:96px_96px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_74%)]" />
      )}
      <div className="orb absolute -left-28 top-1/4 h-72 w-72 rounded-full bg-[#3D7BFF]/20 blur-[110px]" />
      <div className="orb absolute -right-16 top-0 h-80 w-80 rounded-full bg-[#8B6CFF]/14 blur-[130px] [animation-delay:-7s]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}