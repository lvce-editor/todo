import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.sql-comment'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: 'SELECT 1 -- FIXME handle the empty row',
      path: 'query.sql',
    },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('FIXME')
  await expect(item).toContainText('handle the empty row')
}
