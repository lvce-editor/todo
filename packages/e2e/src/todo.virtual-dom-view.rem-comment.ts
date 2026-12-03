import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.rem-comment'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: 'REM TODO support windows scripts', path: 'build.cmd' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('TODO')
  await expect(item).toContainText('support windows scripts')
}
