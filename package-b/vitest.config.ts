import { defineConfig } from 'vitest/config'
import { importSingleTs } from 'import-single-ts'
import type { UserConfigFn } from 'vitest/config'

const imported = (await importSingleTs('@doctolib/upfront-dev/vitest.config.ts')) as { default: UserConfigFn }
const upFrontVitest = imported.default

export default defineConfig(upFrontVitest)
