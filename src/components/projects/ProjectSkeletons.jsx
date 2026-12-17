export default function ProjectSkeletons({ count = 6 }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]"
        >
          <div className="aspect-[16/10] w-full skeleton" />
          <div className="space-y-4 p-6">
            <div className="h-5 w-2/3 rounded skeleton" />
            <div className="h-3 w-full rounded skeleton" />
            <div className="h-3 w-5/6 rounded skeleton" />
            <div className="h-3 w-1/3 rounded skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}