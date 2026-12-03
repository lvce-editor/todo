import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.basic'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO: write documentation', path: 'main.ts' },
  ])

  const item = Locator('button[name="todo:0"]')
  await expect(item).toBeVisible()
  await expect(item).toContainText('TODO')
  await expect(item).toContainText('write documentation')
  await expect(item).toContainText('main.ts')
  await expect(item).toContainText('Line 1')
}
