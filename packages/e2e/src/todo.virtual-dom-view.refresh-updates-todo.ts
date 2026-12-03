import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.refresh-updates-todo'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  const tmpDir = await createTodoWorkspaceAndShow(
    { Command, FileSystem, Workspace },
    [{ content: '// TODO original text', path: 'main.ts' }],
  )
  const todoItem = Locator('.TodoItem')
  await expect(todoItem).toContainText('original text')

  await FileSystem.writeFile(
    `${tmpDir}/main.ts`,
    '// TODO updated text after refresh',
  )
  await Command.executeExtensionCommand('todo.refresh')

  const item = Locator('.TodoItem')
  await expect(item).toHaveCount(1)
  await expect(item).toContainText('updated text after refresh')
}
