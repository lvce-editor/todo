import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.refresh'

export const test: Test = async ({
  Command,
  Editor,
  expect,
  FileSystem,
  Locator,
  Main,
  Workspace,
}) => {
  const tmpDir = await createTodoWorkspaceAndShow(
    { Command, FileSystem, Workspace },
    [{ content: '', path: 'main.ts' }],
  )
  const todoMessage = Locator('.TodoMessage')
  await expect(todoMessage).toHaveText('No todo comments found.')

  await Main.openUri(`${tmpDir}/main.ts`)
  await Editor.type('// TODO refreshed item')
  await Main.save()

  const item = Locator('.TodoItem')
  await expect(item).toBeVisible()
  await expect(item).toContainText('refreshed item')
  await expect(item).toContainText('Line 1')
}
