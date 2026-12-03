import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.sorted-by-line'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: [
        'const first = 1',
        '// TODO earlier task',
        'const second = 2',
        '// TODO later task',
      ].join('\n'),
      path: 'main.ts',
    },
  ])

  const items = Locator('.TodoItem')
  await expect(items).toHaveCount(2)
  const firstItem = items.nth(0)
  await expect(firstItem).toContainText('earlier task')
  const firstItem2 = items.nth(0)
  await expect(firstItem2).toContainText('Line 2')
  const selectedItem = items.nth(1)
  await expect(selectedItem).toContainText('later task')
  const selectedItem2 = items.nth(1)
  await expect(selectedItem2).toContainText('Line 4')
}
