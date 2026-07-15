import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { useIsMobile, useIsTablet } from '@/hooks/use-media-query'

type SidebarContextValue = {
  collapsed: boolean
  mobileOpen: boolean
  isMobile: boolean
  isTablet: boolean
  toggleCollapsed: () => void
  setMobileOpen: (open: boolean) => void
  toggleMobile: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

export function SidebarProvider({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile()
  const isTablet = useIsTablet()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (isTablet && !isMobile) {
      setCollapsed(true)
    }

    if (!isTablet) {
      setCollapsed(false)
    }
  }, [isMobile, isTablet])

  useEffect(() => {
    if (!isMobile) {
      setMobileOpen(false)
    }
  }, [isMobile])

  const toggleCollapsed = useCallback(() => {
    setCollapsed((current) => !current)
  }, [])

  const toggleMobile = useCallback(() => {
    setMobileOpen((current) => !current)
  }, [])

  const value = useMemo(
    () => ({
      collapsed,
      mobileOpen,
      isMobile,
      isTablet,
      toggleCollapsed,
      setMobileOpen,
      toggleMobile,
    }),
    [
      collapsed,
      mobileOpen,
      isMobile,
      isTablet,
      toggleCollapsed,
      toggleMobile,
    ],
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

export function useSidebar() {
  const context = useContext(SidebarContext)

  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider')
  }

  return context
}
