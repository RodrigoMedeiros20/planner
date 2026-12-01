export const routePaths = {
  home: '/',
  boards: '/boards',
  board: '/boards/:boardId',
  settings: '/settings',
  signIn: '/sign-in',
  signUp: '/sign-up',
} as const

export function boardPath(boardId: string) {
  return `/boards/${boardId}`
}
