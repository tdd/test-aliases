import HTML from 'html-webpack-plugin'
import { resolve as resolvePath } from 'node:path'
import TSPaths from 'tsconfig-paths-webpack-plugin'

export default {
  entry: './src/main.tsx',
  output: {
    path: resolvePath(__dirname, './dist/bundle-webpack'),
    filename: 'bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    plugins: [new TSPaths()],
  },
  plugins: [new HTML({ template: './index.html' })],
}
