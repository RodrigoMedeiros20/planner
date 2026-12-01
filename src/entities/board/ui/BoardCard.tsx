import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import { boardPath } from '@/shared/config/routes'
import { boardColorClasses, type Board } from '../model/board'

type BoardCardProps = {
  board: Board
  actions?: ReactNode
  style?: CSSProperties
}

export function BoardCard({ board, actions, style }: BoardCardProps) {
  const colors = boardColorClasses[board.color]

  return (
    <article
      style={style}
      className="bg-card border-border animate-rise has-[a:focus-visible]:ring-ring/50 relative flex items-center gap-3 rounded-[18px] border py-3 pr-2 pl-5 transition-[translate,box-shadow,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgb(30_32_60/0.35)] has-[a:focus-visible]:ring-3"
    >
      <span
        aria-hidden="true"
        className={`${colors.soft} flex size-9 shrink-0 items-center justify-center rounded-[11px] transition-colors duration-300`}
      >
        <span
          className={`${colors.solid} size-3 rounded-[4px] transition-colors duration-300`}
        />
      </span>
      <h2 className="min-w-0 flex-1 truncate text-[15px] font-bold">
        <Link
          to={boardPath(board.id)}
          className="outline-none after:absolute after:inset-0 after:rounded-[18px]"
        >
          {board.name}
        </Link>
      </h2>
      {actions && <div className="relative">{actions}</div>}
    </article>
  )
}
