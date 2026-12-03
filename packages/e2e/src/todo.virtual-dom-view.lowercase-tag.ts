import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.lowercase-tag'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// fixme: normalize this tag', path: 'main.ts' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('FIXME')
  await expect(item).toContainText('normalize this tag')
  const todoTag = Locator('.TodoTag')
  await expect(todoTag).toHaveClass('TodoTagFIXME')
}
