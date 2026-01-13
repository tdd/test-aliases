import { useAuth } from '#core/authentication/hooks/index'

export function LoadingScreen() {
  useAuth()

  return <div>Loading…</div>
}
