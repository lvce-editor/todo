import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.crlf'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: 'const first = 1\r\nconst second = 2\r\n// BUG fix crlf',
      path: 'main.ts',
    },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('fix crlf')
  await expect(item).toContainText('Line 3')
}
