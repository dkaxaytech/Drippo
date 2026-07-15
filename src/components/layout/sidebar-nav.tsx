import { NavLink } from 'react-router-dom'

import { cn } from '@/lib/utils'
import type { NavItem } from '@/lib/navigation'

type SidebarNavProps = {
  items: NavItem[]
  collapsed?: boolean
  onNavigate?: () => void
}

export function SidebarNav({
  items,
  collapsed = false,
  onNavigate,
}: SidebarNavProps) {
  return (
    <nav className={cn(collapsed ? 'space-y-1' : 'space-y-0.5')}>
      {items.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === '/'}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              cn(
                'relative flex items-center gap-3 rounded-[10px] text-[13px] font-medium transition-colors',
                collapsed
                  ? 'mx-auto size-10 justify-center p-0'
                  : 'px-3 py-2.5',
                isActive
                  ? 'bg-[#F0FBE0] text-[#84cc16]'
                  : 'text-[#64748b] hover:bg-slate-50 hover:text-slate-900',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'size-[18px] shrink-0',
                    isActive ? 'text-[#84cc16]' : 'text-[#94a3b8]',
                  )}
                  strokeWidth={isActive ? 2.25 : 1.75}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {isActive && !collapsed && (
                  <span className="absolute top-1/2 right-3 size-1.5 -translate-y-1/2 rounded-full bg-[#84cc16]" />
                )}
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}
