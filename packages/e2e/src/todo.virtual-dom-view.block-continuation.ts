import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.block-continuation'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: ['/*', ' * TODO document the public api', ' */'].join('\n'),
      path: 'main.ts',
    },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('document the public api')
  await expect(item).toContainText('Line 2')
}
