import { createBrowserRouter, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/shared/ProtectedRoute'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CampaignView from './pages/CampaignView'
import CreateCharacter from './pages/CreateCharacter'

/**
 * Router Configuration
 * Define todas las rutas de la aplicación
 * Rutas públicas: /login, /
 * Rutas protegidas: /dashboard
 * 
 * Habilitamos v7_startTransition para preparar para React Router v7
 * que envolverá las actualizaciones de estado en React.startTransition
 */
const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Welcome />,
    },

    {
      path: '/login',
      element: <Login />,
    },

    {
      path: '/dashboard',
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
    },
    {
      path: '/campaign/:campaignId',
      element: (
        <ProtectedRoute>
          <CampaignView />
        </ProtectedRoute>
      ),
    },
    {
      path: '/create-character',
      element: (
        <ProtectedRoute>
          <CreateCharacter />
        </ProtectedRoute>
      ),
    },

    {
      path: '*',
      element: <Navigate to="/" replace />,
    },
  ],
  {
    future: {
      v7_startTransition: true,
    },
  }
)

export default router
