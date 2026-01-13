import { useAuth } from '../../../core/authentication/hooks'

export function LoadingScreen() {
  useAuth()

  return <div>Loading…</div>
}
