import type { CSSProperties } from 'react'
import { boardColorClasses, type Board } from '../model/board'

type BoardCardProps = {
  board: Board
  style?: CSSProperties
}

export function BoardCard({ board, style }: BoardCardProps) {
  const colors = boardColorClasses[board.color]

  return (
    <article
      style={style}
      className="bg-card border-border animate-rise flex items-center gap-3 rounded-[18px] border p-5 transition-colors duration-300"
    >
      <span
        aria-hidden="true"
        className={`${colors.soft} flex size-9 shrink-0 items-center justify-center rounded-[11px]`}
      >
        <span className={`${colors.solid} size-3 rounded-[4px]`} />
      </span>
      <h2 className="truncate text-[15px] font-bold">{board.name}</h2>
    </article>
  )
}
