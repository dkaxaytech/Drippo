import { ChevronLeft, ChevronRight } from 'lucide-react'

import { SidebarNav } from '@/components/layout/sidebar-nav'
import { useSidebar } from '@/components/layout/sidebar-provider'
import { Button } from '@/components/ui/button'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'
import { mainNavItems } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const { collapsed, toggleCollapsed } = useSidebar()

  return (
    <aside
      className={cn(
        'relative hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-200 md:flex',
        collapsed ? 'w-[72px]' : 'w-[248px]',
      )}
    >
      <div
        className={cn(
          'flex h-[72px] items-center gap-2.5 border-b border-slate-100 px-5',
          collapsed && 'justify-center px-2',
        )}
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#84cc16] text-sm font-bold text-white">
          D
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-[15px] font-bold tracking-tight text-slate-900">
              {APP_NAME}
            </p>
            <p className="text-[11px] font-medium text-slate-400">{APP_TAGLINE}</p>
          </div>
        )}
      </div>

      <div
        className={cn(
          'flex-1 overflow-y-auto pb-4',
          collapsed ? 'px-2 pt-3' : 'px-3 pt-3',
        )}
      >
        <SidebarNav items={mainNavItems} collapsed={collapsed} />
      </div>

      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={toggleCollapsed}
        className={cn(
          'absolute z-20 size-6 rounded-full border-slate-200 bg-white text-slate-400 shadow-sm hover:bg-slate-50 hover:text-slate-700',
          '-right-3 bottom-8',
        )}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight className="size-3.5" />
        ) : (
          <ChevronLeft className="size-3.5" />
        )}
      </Button>
    </aside>
  )
}
