import { createBrowserRouter } from 'react-router-dom'

import { RequireAuth } from '@/components/auth/require-auth'
import { AppLayout } from '@/components/layout/app-layout'
import { AnalyticsPage } from '@/pages/analytics'
import { ComponentsPage } from '@/pages/components'
import { DashboardPage } from '@/pages/dashboard'
import { DeliveryPage } from '@/pages/delivery'
import { FinancePage } from '@/pages/finance'
import { LiveHubDetailPage } from '@/pages/live-hub-map/detail'
import { LiveHubMapPage } from '@/pages/live-hub-map'
import { LoginPage } from '@/pages/login'
import { PartnershipsPage } from '@/pages/partnerships'
import { ProductsPage } from '@/pages/products'
import { ProfilePage } from '@/pages/profile'
import { SettingsPage } from '@/pages/settings'
import { SubmissionsPage } from '@/pages/submissions'
import { SupportPage } from '@/pages/support'
import { ThemePage } from '@/pages/theme'
import { UsersPage } from '@/pages/users'

const basename =
  import.meta.env.BASE_URL === '/'
    ? undefined
    : import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter(
  [
    {
      path: '/login',
      element: <LoginPage />,
    },
    {
      path: '/',
      element: (
        <RequireAuth>
          <AppLayout />
        </RequireAuth>
      ),
      children: [
        {
          index: true,
          element: <DashboardPage />,
        },
        {
          path: 'live-hub-map',
          element: <LiveHubMapPage />,
        },
        {
          path: 'live-hub-map/:hubId',
          element: <LiveHubDetailPage />,
        },
        {
          path: 'partnerships',
          element: <PartnershipsPage />,
        },
        {
          path: 'products',
          element: <ProductsPage />,
        },
        {
          path: 'delivery',
          element: <DeliveryPage />,
        },
        {
          path: 'finance',
          element: <FinancePage />,
        },
        {
          path: 'analytics',
          element: <AnalyticsPage />,
        },
        {
          path: 'support',
          element: <SupportPage />,
        },
        {
          path: 'users',
          element: <UsersPage />,
        },
        {
          path: 'submissions',
          element: <SubmissionsPage />,
        },
        {
          path: 'settings',
          element: <SettingsPage />,
        },
        {
          path: 'profile',
          element: <ProfilePage />,
        },
        {
          path: 'theme',
          element: <ThemePage />,
        },
        {
          path: 'components',
          element: <ComponentsPage />,
        },
      ],
    },
  ],
  { basename },
)
