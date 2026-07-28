export const APP_NAME = 'DRIPPO'
export const APP_TAGLINE = 'Fashion OS'

export const ROUTES = {
  login: '/login',
  dashboard: '/',
  liveHubMap: '/live-hub-map',
  liveHubDetail: (hubId: string) => `/live-hub-map/${hubId}`,
  partnerships: '/partnerships',
  products: '/products',
  delivery: '/delivery',
  appPreview: '/app-preview',
  support: '/support',
  analytics: '/analytics',
  finance: '/finance',
  settings: '/settings',
  profile: '/profile',
  users: '/users',
  submissions: '/submissions',
  theme: '/theme',
  components: '/components',
} as const
