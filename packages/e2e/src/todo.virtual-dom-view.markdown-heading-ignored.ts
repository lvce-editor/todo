import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.markdown-heading-ignored'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '# TODO release checklist', path: 'README.md' },
  ])

  const todoMessage = Locator('.TodoMessage')
  await expect(todoMessage).toHaveText('No todo comments found.')
  const todoItem = Locator('.TodoItem')
  await expect(todoItem).toHaveCount(0)
}
