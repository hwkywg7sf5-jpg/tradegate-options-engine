const accentClasses = {
  neutral: "bg-slate-400",
  green: "bg-emerald-400",
  blue: "bg-sky-400",
  violet: "bg-violet-400",
};

export function MetricCard({
  label,
  value,
  detail,
  accent,
}: {
  label: string;
  value: string;
  detail: string;
  accent: keyof typeof accentClasses;
}) {
  return (
    <article className="rounded-xl border border-white/8 bg-white/[0.025] p-4">
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${accentClasses[accent]}`} />
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      </div>
      <p className="mt-5 text-2xl font-bold tracking-tight text-slate-100">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </article>
  );
}
