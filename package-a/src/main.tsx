import { createRoot } from 'react-dom/client'

import { LoadingScreen } from './app/components/loading-screen'

const container = document.getElementById('root')

if (container) {
  const root = createRoot(container)
  root.render(<LoadingScreen />)
}
