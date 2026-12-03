import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.accessibility'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO: keyboard friendly', path: 'main.ts' },
  ])

  const list = Locator('.TodoList')
  await expect(list).toHaveAttribute('aria-label', 'Todo comments')
  const item = Locator('.TodoItem')
  await expect(item).toHaveAttribute(
    'aria-label',
    'TODO: keyboard friendly, main.ts, line 1',
  )
  await expect(item).toHaveAttribute('title', 'main.ts:1:4')
}
