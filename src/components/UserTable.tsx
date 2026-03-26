import type { DashboardUser } from '../api/types'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

type UserTableProps = {
  rows: DashboardUser[]
}

function statusClass(status: DashboardUser['status']) {
  if (status === 'Active') return 'bg-[#ed7e07]/20 text-[#0f1729]'
  if (status === 'Pending') return 'bg-[#0f1729]/15 text-[#0f1729]'
  return 'bg-black/20 text-black'
}

export function UserTable({ rows }: UserTableProps) {
  return (
    <>
      {/* Mobile card layout */}
      <div className="space-y-3 md:hidden">
        {rows.map((user) => (
          <div key={user.id} className="rounded-xl border border-[#0f1729]/10 p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-[#0f1729]">{user.name}</p>
                <p className="text-xs text-[#0f1729]/60">{user.email}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${statusClass(user.status)}`}>
                {user.status}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0f1729]/70">
              <span>{user.role} · {user.lastActive}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-md border border-[#0f1729]/20 p-1.5 text-[#0f1729] transition hover:bg-[#0f1729] hover:text-white"
                  aria-label={`Edit ${user.name}`}
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="rounded-md border border-[#0f1729]/20 p-1.5 text-[#0f1729] transition hover:bg-black hover:text-white"
                  aria-label={`Delete ${user.name}`}
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table layout */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.15em] text-[#0f1729]/60">
            <tr>
              <th className="px-3 py-3">Name</th>
              <th className="px-3 py-3">Role</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Last Active</th>
              <th className="px-3 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((user) => (
              <tr key={user.id} className="border-t border-[#0f1729]/10">
                <td className="px-3 py-3">
                  <p className="font-medium text-[#0f1729]">{user.name}</p>
                  <p className="text-xs text-[#0f1729]/60">{user.email}</p>
                </td>
                <td className="px-3 py-3 text-[#0f1729]/80">{user.role}</td>
                <td className="px-3 py-3">
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold ${statusClass(user.status)}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-3 py-3 text-[#0f1729]/80">{user.lastActive}</td>
                <td className="px-3 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      className="rounded-md border border-[#0f1729]/20 p-2 text-[#0f1729] transition hover:bg-[#0f1729] hover:text-white"
                      aria-label={`Edit ${user.name}`}
                    >
                      <FiEdit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-[#0f1729]/20 p-2 text-[#0f1729] transition hover:bg-black hover:text-white"
                      aria-label={`Delete ${user.name}`}
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
