import { X } from 'lucide-react'
import { useEffect } from 'react'

import { SidebarNav } from '@/components/layout/sidebar-nav'
import { useSidebar } from '@/components/layout/sidebar-provider'
import { Button } from '@/components/ui/button'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'
import { mainNavItems } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function MobileSidebar() {
  const { mobileOpen, setMobileOpen, isMobile } = useSidebar()

  useEffect(() => {
    if (!isMobile) {
      return
    }

    document.body.style.overflow = mobileOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobile, mobileOpen])

  if (!isMobile) {
    return null
  }

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 md:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-[72px] items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#84cc16] text-sm font-bold text-white">
              D
            </div>
            <div>
              <p className="text-[15px] font-bold tracking-tight text-slate-900">
                {APP_NAME}
              </p>
              <p className="text-[11px] font-medium text-slate-400">
                {APP_TAGLINE}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <SidebarNav
            items={mainNavItems}
            onNavigate={() => setMobileOpen(false)}
          />
        </div>
      </aside>
    </>
  )
}
