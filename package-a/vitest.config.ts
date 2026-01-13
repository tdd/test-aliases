import { defineConfig, mergeConfig } from 'vitest/config'
import { importSingleTs } from 'import-single-ts'
import tsconfigPaths from 'vite-tsconfig-paths'
import type { UserConfigFn } from 'vitest/config'

const imported = (await importSingleTs('@doctolib/upfront-dev/vitest.config.ts')) as { default: UserConfigFn }
const upFrontVitest = imported.default

export default defineConfig((configEnv) =>
  mergeConfig(upFrontVitest(configEnv), {
    plugins: [tsconfigPaths()],
  })
)
