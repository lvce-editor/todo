import type { Test } from '@lvce-editor/test-with-playwright'
import { createTodoWorkspaceAndShow } from './_todo.virtual-dom-view.shared.js'

export const name = 'todo.virtual-dom-view.excluded-folder-case'

export const test: Test = async ({
  Command,
  expect,
  FileSystem,
  Locator,
  Workspace,
}) => {
  await createTodoWorkspaceAndShow({ Command, FileSystem, Workspace }, [
    { content: '// TODO visible', path: 'src/main.ts' },
    {
      content: '// TODO hidden dependency',
      path: 'NODE_MODULES/pkg/index.js',
    },
    { content: '// TODO hidden output', path: 'DIST/bundle.js' },
  ])

  const items = Locator('.TodoItem')
  await expect(items).toHaveCount(1)
  await expect(items).toContainText('visible')
}
