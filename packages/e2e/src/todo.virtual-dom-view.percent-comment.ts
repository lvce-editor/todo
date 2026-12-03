import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.percent-comment'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '% HACK replace this workaround', path: 'script.m' },
  ])

  const item = Locator('.TodoItem')
  await expect(item).toContainText('HACK')
  await expect(item).toContainText('replace this workaround')
}
