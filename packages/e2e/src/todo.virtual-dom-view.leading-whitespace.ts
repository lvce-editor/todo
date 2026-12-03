import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.leading-whitespace'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '    // BUG: preserve indentation', path: 'main.ts' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('BUG')
  await expect(item).toContainText('preserve indentation')
  await expect(item).toHaveAttribute('title', 'main.ts:1:8')
}
