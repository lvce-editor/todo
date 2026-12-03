import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.owner'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO(alice): review ownership', path: 'main.ts' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('review ownership')
  await expect(item).toHaveAttribute(
    'aria-label',
    'TODO: review ownership, main.ts, line 1',
  )
}
