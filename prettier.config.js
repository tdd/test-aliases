/** @type { import("prettier").Config } */
// @ts-ignore this file is not typed
const upfrontConfig = (await import('@doctolib/upfront-dev/prettier.config.js')).default // Prefer dynamic import over import for @type

/** @type { import("prettier").Config } */
export default {
  ...upfrontConfig,
  plugins: ['@trivago/prettier-plugin-sort-imports'],
  importOrder: ['^[./]'],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
}
