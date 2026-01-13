import { defineConfig, mergeConfig, type UserConfigFn } from 'vite'
import { importSingleTs } from 'import-single-ts'
import tsconfigPaths from 'vite-tsconfig-paths'

const imported = (await importSingleTs('@doctolib/upfront-dev/vite.config.ts')) as { default: UserConfigFn }
const upFrontVite = imported.default

export default defineConfig((configEnv) =>
  mergeConfig(upFrontVite(configEnv), {
    outDir: 'dist/bundle',
    plugins: [tsconfigPaths()],
  })
)
