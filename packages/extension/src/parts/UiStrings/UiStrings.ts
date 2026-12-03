export const refreshTodos = 'Refresh Todos'

export const line = (number: number): string => `Line ${number}`

export const summary = (
  todoCount: number,
  fileCount: number,
  suffix: string,
): string =>
  `${todoCount} ${todoCount === 1 ? 'todo' : 'todos'} in ${fileCount} ${fileCount === 1 ? 'file' : 'files'}.${suffix}`
