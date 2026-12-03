import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.inline-comment'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: 'const value = 1 // TODO handle the inline case',
      path: 'main.ts',
    },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('handle the inline case')
  await expect(item).toContainText('Line 1')
}
