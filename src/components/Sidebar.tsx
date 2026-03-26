import type { IconType } from 'react-icons'
import { FiGrid, FiSettings, FiShield, FiUser, FiUsers, FiX } from 'react-icons/fi'

type SidebarProps = {
  open: boolean
  activeItem: string
  onClose: () => void
  onSelect: (item: string) => void
}

const navItems = [
  { id: 'Dashboard', icon: FiGrid },
  { id: 'Users', icon: FiUsers },
  { id: 'Roles & Permissions', icon: FiShield },
  { id: 'Admin Area', icon: FiSettings },
]

export function Sidebar({ open, activeItem, onClose, onSelect }: SidebarProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-20 bg-black/50 transition ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed right-0 top-0 z-30 h-full w-full max-w-[340px] bg-[#0f1729] px-5 py-6 text-white transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="mb-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#ed7e07] text-[#0f1729]">
              <FiUser className="h-5 w-5" />
            </div>
            <div>
              <p className="font-['Space_Grotesk'] text-lg font-semibold">AlyaFour</p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">Admin Panel</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="grid h-9 w-9 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-2">
          {navItems.map(({ id, icon: Icon }: { id: string; icon: IconType }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                onSelect(id)
                onClose()
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                activeItem === id
                  ? 'bg-[#ed7e07] text-[#0f1729]'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {id}
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}
