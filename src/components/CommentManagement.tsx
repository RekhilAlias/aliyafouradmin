import type { CommentItem } from '../api/types'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

type CommentManagementProps = {
  rows: CommentItem[]
}

export function CommentManagement({ rows }: CommentManagementProps) {
  return (
    <div className="space-y-2 sm:space-y-3 w-full min-w-0">
      {rows.map((comment) => (
        <article key={comment.id} className="rounded-xl border border-[#0f1729]/10 px-3 py-2.5 sm:p-4 w-full min-w-0 overflow-hidden">
          <div className="mb-2.5 sm:mb-3 flex items-start justify-between gap-1.5 sm:gap-2 sm:items-center w-full min-w-0">
            <p className="font-medium text-[#0f1729] flex-1 min-w-0 break-words text-sm sm:text-base">{comment.author}</p>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                className="rounded-md border border-[#0f1729]/20 p-1.5 text-[#0f1729] transition hover:bg-[#0f1729] hover:text-white"
                aria-label={`Edit comment by ${comment.author}`}
              >
                <FiEdit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-md border border-[#0f1729]/20 p-1.5 text-[#0f1729] transition hover:bg-black hover:text-white"
                aria-label={`Delete comment by ${comment.author}`}
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="break-words text-xs sm:text-sm text-[#0f1729]/80 w-full min-w-0">{comment.content}</p>
          <div className="mt-2.5 sm:mt-3 flex flex-col gap-1 text-xs text-[#0f1729]/60 sm:flex-row sm:items-center sm:justify-between sm:gap-2 w-full min-w-0">
            <span className="break-words min-w-0">{comment.post}</span>
            <span className="shrink-0">{comment.reported ? 'Reported by users' : 'No reports'}</span>
          </div>
        </article>
      ))}
    </div>
  )
}
