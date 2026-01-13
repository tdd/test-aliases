import { defineConfig, type UserConfigFn } from 'vite'
import { importSingleTs } from 'import-single-ts'

const imported = (await importSingleTs('@doctolib/upfront-dev/vite.config.ts')) as { default: UserConfigFn }
const upFrontVite = imported.default

export default defineConfig(upFrontVite)
