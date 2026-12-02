import { boardColorClasses, type Board } from '../model/board'

type BoardTagProps = {
  board: Pick<Board, 'name' | 'color'>
}

export function BoardTag({ board }: BoardTagProps) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span
        aria-hidden="true"
        className={`${boardColorClasses[board.color].solid} size-2 shrink-0 rounded-full`}
      />
      <span className="truncate">{board.name}</span>
    </span>
  )
}
