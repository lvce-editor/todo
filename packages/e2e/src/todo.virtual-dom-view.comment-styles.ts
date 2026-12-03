import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.comment-styles'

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
        '// TODO javascript',
        '# FIXME python',
        '/* HACK css */',
        '<!-- BUG html -->',
        '; XXX ini',
      ].join('\n'),
      path: 'comments.txt',
    },
  ])

  const items = Locator('.TodoItem')
  await expect(items).toHaveCount(5)
  const firstItem = items.nth(0)
  await expect(firstItem).toContainText('TODO')
  const selectedItem = items.nth(1)
  await expect(selectedItem).toContainText('FIXME')
  const selectedItem2 = items.nth(2)
  await expect(selectedItem2).toContainText('HACK')
  const selectedItem3 = items.nth(3)
  await expect(selectedItem3).toContainText('BUG')
  const selectedItem4 = items.nth(4)
  await expect(selectedItem4).toContainText('XXX')
}
