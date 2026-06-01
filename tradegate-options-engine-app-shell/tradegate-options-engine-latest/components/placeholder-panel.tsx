export function PlaceholderPanel({
  title,
  description,
  items,
  emptyLabel,
  actionLabel,
}: {
  title: string;
  description: string;
  items?: string[];
  emptyLabel?: string;
  actionLabel?: string;
}) {
  return (
    <article className="rounded-xl border border-white/8 bg-white/[0.025]">
      <div className="border-b border-white/8 px-5 py-4">
        <h2 className="text-sm font-bold text-slate-100">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
      <div className="p-5">
        {items ? (
          <ol className="space-y-3">
            {items.map((item, index) => (
              <li key={item} className="flex items-center gap-3 rounded-lg border border-white/7 bg-black/10 px-3 py-3 text-sm text-slate-300">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-400/10 text-xs font-bold text-emerald-400">{index + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        ) : (
          <div className="grid min-h-40 place-items-center rounded-lg border border-dashed border-white/10 bg-black/10 p-6 text-center">
            <div>
              <div className="mx-auto mb-3 size-8 rounded-full border border-emerald-400/25 bg-emerald-400/8" />
              <p className="text-sm font-semibold text-slate-400">{emptyLabel}</p>
              {actionLabel && <button className="mt-4 rounded-lg border border-emerald-400/25 bg-emerald-400/8 px-3 py-2 text-xs font-bold text-emerald-300">{actionLabel}</button>}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
