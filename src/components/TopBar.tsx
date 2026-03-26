import { FiUser } from 'react-icons/fi'

type TopBarProps = {
  onProfileToggle: () => void
}

export function TopBar({  onProfileToggle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-[#0f1729]/10 bg-white/90 px-4 py-3 backdrop-blur sm:px-8 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#0f1729]/60">Control Center</p>
          <h1 className="font-['Space_Grotesk'] text-lg font-semibold text-[#0f1729] sm:text-2xl">Dashboard</h1>
        </div>

        <button
          type="button"
          onClick={onProfileToggle}
          className="rounded-full ring-offset-2 transition hover:ring-2 hover:ring-[#ed7e07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ed7e07]"
          aria-label="Toggle sidebar"
        >
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#ed7e07] text-[#0f1729]">
            <FiUser className="h-5 w-5" />
          </div>
        </button>
      </div>
    </header>
  )
}
