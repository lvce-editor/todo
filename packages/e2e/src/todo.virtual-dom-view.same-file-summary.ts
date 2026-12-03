import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.same-file-summary'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: '// TODO first task\n// FIXME second task',
      path: 'main.ts',
    },
  ])

  const todoItem = Locator('.TodoItem')
  await expect(todoItem).toHaveCount(2)
  const todoSummary = Locator('.TodoSummary')
  await expect(todoSummary).toHaveText('2 todos in 1 file.')
}
