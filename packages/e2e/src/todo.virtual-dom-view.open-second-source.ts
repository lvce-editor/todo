import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.open-second-source'

export const test: Test = async ({
  Command,
  Editor,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  const content = 'const value = 1\n// TODO open the second file'
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO first file', path: 'a.ts' },
    { content, path: 'b.ts' },
  ])

  const items = Locator('.TodoItem')
  await expect(items).toHaveCount(2)
  const secondItem = Locator('button[name="todo:1"]')
  await expect(secondItem).toContainText('b.ts')
  // eslint-disable-next-line e2e/no-direct-click
  await secondItem.click()

  // eslint-disable-next-line e2e/no-sleep-command -- The pinned runner has no retryable assertion for the editor selection after this click.
  await Command.execute('Timeout.sleep', 1000)
  await Editor.shouldHaveText(content)
  await Editor.shouldHaveSelections(new Uint32Array([1, 3, 1, 3]))
}
