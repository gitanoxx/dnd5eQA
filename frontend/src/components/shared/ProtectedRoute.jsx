import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../../store/useAuthStore'

/**
 * ProtectedRoute Component
 * Wraps routes that require authentication
 * Redirects to login if user is not authenticated
 */
export function ProtectedRoute({ children }) {
  const { token, user } = useAuthStore()
  
  if (!token || !user) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

export default ProtectedRoute
