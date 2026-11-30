import type { Tables } from '@/shared/api/supabase'

export const boardColors = ['lilac', 'sky', 'mint'] as const

export type BoardColor = (typeof boardColors)[number]

export type Board = Omit<Tables<'boards'>, 'color'> & {
  color: BoardColor
}

export type BoardInput = Pick<Board, 'name' | 'color'>

export const boardColorClasses: Record<
  BoardColor,
  { solid: string; soft: string }
> = {
  lilac: { solid: 'bg-board-lilac', soft: 'bg-board-lilac-soft' },
  sky: { solid: 'bg-board-sky', soft: 'bg-board-sky-soft' },
  mint: { solid: 'bg-board-mint', soft: 'bg-board-mint-soft' },
}

function isBoardColor(value: string): value is BoardColor {
  return boardColors.includes(value as BoardColor)
}

export function toBoard(row: Tables<'boards'>): Board {
  return { ...row, color: isBoardColor(row.color) ? row.color : 'lilac' }
}
