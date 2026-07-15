import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { isAuthenticated } from '@/lib/auth'
import { ROUTES } from '@/lib/constants'

export function RequireAuth({ children }: { children: ReactNode }) {
  const location = useLocation()

  if (!isAuthenticated()) {
    return <Navigate to={ROUTES.login} state={{ from: location }} replace />
  }

  return <>{children}</>
}
