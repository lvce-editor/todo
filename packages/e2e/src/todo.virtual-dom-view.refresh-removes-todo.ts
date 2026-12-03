import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.refresh-removes-todo'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  const tmpDir = await createTodoWorkspaceAndShow(
    { Command, FileSystem, Workspace },
    [{ content: '// TODO remove after refresh', path: 'main.ts' }],
  )
  const todoItem = Locator('.TodoItem')
  await expect(todoItem).toHaveCount(1)

  await FileSystem.writeFile(`${tmpDir}/main.ts`, 'export const value = 1')
  await Command.executeExtensionCommand('todo.refresh')

  const todoItem2 = Locator('.TodoItem')
  await expect(todoItem2).toHaveCount(0)
  const todoMessage = Locator('.TodoMessage')
  await expect(todoMessage).toHaveText('No todo comments found.')
}
