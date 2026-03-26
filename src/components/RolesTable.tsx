import type { RolePermission } from '../api/types'

type RolesTableProps = {
  rows: RolePermission[]
}

function splitPermissionSet(permissionSet: string) {
  return permissionSet
    .split('+')
    .map((part) => part.trim())
    .filter(Boolean)
}

const permissionBubbleClass =
  'inline-flex items-center rounded-full border border-[#ed7e07]/35 bg-[#ed7e07]/18 px-3 py-1 text-xs font-semibold leading-none text-[#0f1729] whitespace-nowrap'

export function RolesTable({ rows }: RolesTableProps) {
  return (
    <>
      {/* Mobile card layout */}
      <div className="space-y-3 md:hidden">
        {rows.map((role) => (
          <div key={role.id} className="rounded-xl border border-[#0f1729]/10 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium text-[#0f1729]">{role.role}</p>
              <span className="text-sm text-[#0f1729]/70">{role.members} members</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {splitPermissionSet(role.permissionSet).map((permission) => (
                <span key={`${role.id}-${permission}`} className={permissionBubbleClass}>
                  {permission}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table layout */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.15em] text-[#0f1729]/60">
            <tr>
              <th className="px-3 py-3">Role</th>
              <th className="px-3 py-3">Members</th>
              <th className="px-3 py-3">Permission Set</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((role) => (
              <tr key={role.id} className="border-t border-[#0f1729]/10">
                <td className="px-3 py-3 font-medium text-[#0f1729]">{role.role}</td>
                <td className="px-3 py-3 text-[#0f1729]/80">{role.members}</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-2">
                    {splitPermissionSet(role.permissionSet).map((permission) => (
                      <span key={`${role.id}-${permission}`} className={permissionBubbleClass}>
                        {permission}
                      </span>
                    ))}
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
