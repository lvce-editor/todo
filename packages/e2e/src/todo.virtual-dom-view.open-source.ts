import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.open-source'

export const test: Test = async ({
  Command,
  Editor,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  const content = [
    'export const first = 1',
    'export const second = 2',
    '  // TODO open this task',
  ].join('\n')
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content, path: 'src/main.ts' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toBeVisible()
  // eslint-disable-next-line e2e/no-direct-click
  await item.click()

  // eslint-disable-next-line e2e/no-sleep-command -- The pinned runner has no retryable assertion for the editor selection after this click.
  await Command.execute('Timeout.sleep', 200)
  await Editor.shouldHaveText(content)
  await Editor.shouldHaveSelections(new Uint32Array([2, 5, 2, 5]))
}
