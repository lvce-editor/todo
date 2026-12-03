import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.no-false-positive'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    {
      content: [
        'const TODO = "identifier"',
        'const url = "https://example.com/TODO"',
        'TODO is plain text',
      ].join('\n'),
      path: 'main.ts',
    },
  ])

  const todoMessage = Locator('.TodoMessage')
  await expect(todoMessage).toHaveText('No todo comments found.')
}
