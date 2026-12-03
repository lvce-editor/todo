import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.nested-files'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: '<!-- TODO: improve nested component -->',
      path: 'packages/app/src/component.html',
    },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toBeVisible()
  await expect(item).toContainText('packages/app/src/component.html')
  await expect(item).toContainText('improve nested component')
}
