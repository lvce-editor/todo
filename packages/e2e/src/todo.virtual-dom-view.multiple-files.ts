import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.multiple-files'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '# FIXME repair configuration', path: 'config.py' },
    { content: 'const value = 1\n// TODO add validation', path: 'src/main.ts' },
  ])

  const items = Locator('.TodoItem')
  await expect(items).toHaveCount(2)
  const firstItem = items.nth(0)
  await expect(firstItem).toContainText('config.py')
  const selectedItem = items.nth(1)
  await expect(selectedItem).toContainText('src/main.ts')
  const todoSummary = Locator('.TodoSummary')
  await expect(todoSummary).toHaveText('2 todos in 2 files.')
}
