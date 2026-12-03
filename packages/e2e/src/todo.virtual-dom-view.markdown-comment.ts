import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.markdown-comment'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: '# Project\n<!-- TODO: improve the readme -->',
      path: 'README.md',
    },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('improve the readme')
  await expect(item).toContainText('Line 2')
}
