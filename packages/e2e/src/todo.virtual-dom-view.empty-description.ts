import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.empty-description'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO', path: 'main.ts' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('No description')
  await expect(item).toHaveAttribute(
    'aria-label',
    'TODO: No description, main.ts, line 1',
  )
}
