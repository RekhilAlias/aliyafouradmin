import type { BlogPost } from '../api/types'

type AdminAreaProps = {
  stats: { total: number; published: number; draft: number; archived: number }
  recent: BlogPost[]
}

function statusClass(status: BlogPost['status']) {
  if (status === 'Published') return 'bg-[#ed7e07]/20 text-[#0f1729]'
  if (status === 'Draft') return 'bg-[#0f1729]/15 text-[#0f1729]'
  return 'bg-black/15 text-black'
}

export function AdminArea({ stats, recent }: AdminAreaProps) {
  return (
    <div className="space-y-5">
      {/* Stat counters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total Blogs', value: stats.total },
          { label: 'Published', value: stats.published },
          { label: 'Draft', value: stats.draft },
          { label: 'Archived', value: stats.archived },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-[#0f1729] p-3 text-center text-white">
            <p className="font-['Space_Grotesk'] text-2xl font-semibold">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-white/60">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent blogs */}
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.15em] text-[#0f1729]/60">Recent Blogs</p>
        <div className="space-y-2">
          {recent.map((blog) => (
            <div
              key={blog.id}
              className="flex flex-col items-start gap-2 rounded-lg border border-[#0f1729]/10 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 w-full">
                <p className="truncate text-sm font-medium text-[#0f1729]">{blog.title}</p>
                <p className="truncate text-xs text-[#0f1729]/60">
                  {blog.author} · {blog.date} · {blog.views.toLocaleString()} views
                </p>
              </div>
              <span
                className={`rounded-full px-2 py-1 text-xs font-semibold sm:shrink-0 ${statusClass(blog.status)}`}
              >
                {blog.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
