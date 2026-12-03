import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.empty'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: 'export const value = 1', path: 'main.ts' },
  ])

  const message = Locator('.TodoMessage')
  await expect(message).toBeVisible()
  await expect(message).toHaveText('No todo comments found.')
  const todoItem = Locator('.TodoItem')
  await expect(todoItem).toHaveCount(0)
}
