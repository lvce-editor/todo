import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.unfinished-owner'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO(alice', path: 'main.ts' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('(alice')
  await expect(item).toHaveAttribute(
    'aria-label',
    'TODO: (alice, main.ts, line 1',
  )
}
