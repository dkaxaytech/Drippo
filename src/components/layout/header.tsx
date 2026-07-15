import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  User,
  Zap,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { useSidebar } from '@/components/layout/sidebar-provider'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { signOut } from '@/lib/auth'
import { ROUTES } from '@/lib/constants'
import { allNavItems } from '@/lib/navigation'
import { cn } from '@/lib/utils'

function getPageTitle(pathname: string) {
  const match = allNavItems.find((item) =>
    item.href === '/' ? pathname === '/' : pathname.startsWith(item.href),
  )

  if (pathname === ROUTES.profile) {
    return 'Profile'
  }

  if (pathname.startsWith(ROUTES.liveHubMap)) {
    return 'Live Hub Map & Performance'
  }

  if (pathname.startsWith(ROUTES.partnerships)) {
    return 'Partnership Management'
  }

  if (pathname.startsWith(ROUTES.products)) {
    return 'Product Management'
  }

  if (pathname.startsWith(ROUTES.delivery)) {
    return 'Delivery Management'
  }

  if (pathname.startsWith(ROUTES.finance)) {
    return 'Finance & Payouts'
  }

  if (pathname.startsWith(ROUTES.analytics)) {
    return 'Analytics & Reports'
  }

  if (pathname.startsWith(ROUTES.support)) {
    return 'Support Center'
  }

  return match?.label ?? 'Dashboard Overview'
}

function useLiveClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const time = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
    .format(now)
    .toLowerCase()

  const date = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now)

  return { time, date }
}

export function Header() {
  const { pathname } = useLocation()
  const { toggleMobile, collapsed, toggleCollapsed, isMobile, isTablet } =
    useSidebar()
  const navigate = useNavigate()
  const pageTitle = getPageTitle(pathname)
  const { time, date } = useLiveClock()

  function handleSignOut() {
    signOut()
    navigate(ROUTES.login, { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 lg:gap-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-2">
        {isMobile ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobile}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
        ) : isTablet ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleCollapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <Menu className="size-5" />
          </Button>
        ) : null}

        <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 lg:text-xl">
          {pageTitle}
        </h1>
      </div>

      <div className="ml-auto flex items-center gap-2.5 lg:gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="Search anything..."
            className="h-10 w-48 rounded-[10px] border-transparent bg-[#f1f5f9] pl-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:bg-white lg:w-64 xl:w-72"
          />
        </div>

        <div className="hidden text-right lg:block">
          <p className="text-sm font-semibold tabular-nums text-slate-800">
            {time}
          </p>
          <p className="text-xs text-slate-400">{date}</p>
        </div>

        <Button className="hidden h-10 rounded-[10px] bg-[#84cc16] px-4 text-sm font-semibold text-white hover:bg-[#65a30d] sm:inline-flex">
          <Zap className="size-4 fill-white" />
          Quick Actions
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="relative size-10 rounded-[10px] border-slate-200 bg-white shadow-none hover:bg-slate-50"
          aria-label="Notifications"
        >
          <Bell className="size-5 text-slate-600" />
          <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            5
          </span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                'flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white py-1.5 pr-2.5 pl-1.5 transition-colors hover:bg-slate-50',
              )}
            >
              <Avatar className="size-8">
                <AvatarFallback className="bg-[#84cc16] text-xs font-bold text-white">
                  SA
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-semibold text-slate-800 xl:inline">
                Super Admin
              </span>
              <ChevronDown className="hidden size-4 text-slate-400 xl:inline" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>
                <p className="text-sm font-medium">Super Admin</p>
                <p className="text-xs font-normal text-muted-foreground">
                  admin@drippo.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to={ROUTES.profile}>
                <User />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={handleSignOut}
              className="text-destructive focus:text-destructive"
            >
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
