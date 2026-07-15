const AUTH_KEY = 'drippo.auth'

export const DEMO_CREDENTIALS = {
  email: 'admin@drippo.com',
  password: 'drippo123',
}

export function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === 'true'
}

export function signIn(email: string, password: string) {
  const ok =
    email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    password === DEMO_CREDENTIALS.password

  if (ok) {
    localStorage.setItem(AUTH_KEY, 'true')
  }

  return ok
}

export function signOut() {
  localStorage.removeItem(AUTH_KEY)
}
