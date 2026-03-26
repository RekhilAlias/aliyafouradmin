import type { ReactNode } from 'react'

type SectionCardProps = {
  title: string
  subtitle: string
  rightSlot?: ReactNode
  children: ReactNode
}

export function SectionCard({ title, subtitle, rightSlot, children }: SectionCardProps) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[#0f1729]/15 bg-white px-3 py-4 sm:p-6 shadow-[0_10px_30px_rgba(15,23,41,0.08)]">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-2 sm:gap-3 border-b border-[#0f1729]/10 pb-4">
        <div className="min-w-0 flex-1">
          <h2 className="font-['Space_Grotesk'] text-lg sm:text-xl font-semibold text-[#0f1729] truncate">{title}</h2>
          <p className="text-xs sm:text-sm text-[#0f1729]/70 truncate">{subtitle}</p>
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </header>
      <div className="w-full min-w-0 overflow-x-hidden">
        {children}
      </div>
    </section>
  )
}
