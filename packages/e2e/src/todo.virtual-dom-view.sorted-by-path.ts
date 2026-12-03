import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.sorted-by-path'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO last path', path: 'z.ts' },
    { content: '// TODO first path', path: 'a.ts' },
  ])

  const items = Locator('.TodoItem')
  await expect(items).toHaveCount(2)
  const firstItem = items.nth(0)
  await expect(firstItem).toContainText('a.ts')
  const selectedItem = items.nth(1)
  await expect(selectedItem).toContainText('z.ts')
}
