import type { CSSProperties, ReactNode } from 'react'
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
      className="bg-card border-border animate-rise flex items-center gap-3 rounded-[18px] border py-3 pr-2 pl-5 transition-colors duration-300"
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
        {board.name}
      </h2>
      {actions}
    </article>
  )
}
