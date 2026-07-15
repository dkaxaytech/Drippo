import { Eye, EyeOff, Lock, Mail, Zap } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { APP_NAME, APP_TAGLINE, ROUTES } from '@/lib/constants'
import { DEMO_CREDENTIALS, signIn } from '@/lib/auth'

type LocationState = {
  from?: { pathname?: string }
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as LocationState)?.from?.pathname ?? ROUTES.dashboard

  const [email, setEmail] = useState(DEMO_CREDENTIALS.email)
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password)
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setLoading(true)

    window.setTimeout(() => {
      const ok = signIn(email, password)
      setLoading(false)

      if (ok) {
        navigate(from, { replace: true })
      } else {
        setError('Invalid email or password. Try the demo credentials below.')
      }
    }, 450)
  }

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 overflow-hidden bg-slate-900 lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#84cc1633,transparent_45%),radial-gradient(circle_at_80%_80%,#84cc1622,transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[#84cc16] text-lg font-bold text-white">
              D
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight text-white">
                {APP_NAME}
              </p>
              <p className="text-sm text-slate-400">{APP_TAGLINE}</p>
            </div>
          </div>

          <div className="max-w-md space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#84cc16]/15 px-3 py-1 text-sm font-medium text-[#a3e635]">
              <Zap className="size-3.5 fill-[#a3e635]" />
              Super Admin Console
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white">
              Run your fashion commerce, end to end.
            </h1>
            <p className="text-base leading-relaxed text-slate-400">
              Track hubs, partners, deliveries, and payouts in real time — all
              from one powerful DRIPPO dashboard.
            </p>
          </div>

          <div className="flex gap-8">
            <div>
              <p className="text-2xl font-bold text-white">312</p>
              <p className="text-sm text-slate-400">Active partners</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">₹48.2L</p>
              <p className="text-sm text-slate-400">Monthly sales</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">94%</p>
              <p className="text-sm text-slate-400">Delivery SLA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[#84cc16] text-lg font-bold text-white">
              D
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight text-slate-900">
                {APP_NAME}
              </p>
              <p className="text-sm text-slate-400">{APP_TAGLINE}</p>
            </div>
          </div>

          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome back
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Sign in to your admin account to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@drippo.com"
                  className="h-11 pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button
                  type="button"
                  className="text-sm font-medium text-[#65a30d] hover:text-[#4d7c0f]"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className="h-11 px-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="size-4 rounded border-slate-300 text-[#84cc16] focus:ring-[#84cc16]"
              />
              Keep me signed in
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full rounded-full bg-[#84cc16] text-sm font-semibold text-white hover:bg-[#65a30d]"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm">
            <p className="font-medium text-slate-700">Demo credentials</p>
            <p className="mt-1 text-slate-500">
              {DEMO_CREDENTIALS.email} · {DEMO_CREDENTIALS.password}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
