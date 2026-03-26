type MetricCardProps = {
  label: string
  value: string
  change: string
}

export function MetricCard({ label, value, change }: MetricCardProps) {
  return (
    <article className="min-w-0 rounded-xl border border-[#0f1729]/10 bg-[#0f1729] p-3 text-white transition hover:-translate-y-0.5 sm:p-4">
      <p className="truncate text-xs uppercase tracking-tight text-white/70">{label}</p>
      <p className="mt-1 font-['Space_Grotesk'] text-xl font-semibold sm:mt-2 sm:text-2xl">{value}</p>
      <p className="mt-1 truncate text-sm text-[#ed7e07]">{change} this week</p>
    </article>
  )
}
