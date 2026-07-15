import { Outlet } from 'react-router-dom'

import { Header } from '@/components/layout/header'
import { MobileSidebar } from '@/components/layout/mobile-sidebar'
import { Sidebar } from '@/components/layout/sidebar'
import { SidebarProvider } from '@/components/layout/sidebar-provider'

export function AppLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f8fafc]">
        <Sidebar />
        <MobileSidebar />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
