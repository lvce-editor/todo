import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.refresh-action-accessibility'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO inspect refresh action', path: 'main.ts' },
  ])

  const refreshButton = Locator(
    'button.IconButton[data-command="todo.refresh"]',
  )
  await expect(refreshButton).toBeVisible()
  await expect(refreshButton).toHaveAttribute('name', 'refresh')
  await expect(refreshButton).toHaveAttribute('title', 'Refresh Todos')
  await expect(refreshButton).toHaveCount(1)
}
