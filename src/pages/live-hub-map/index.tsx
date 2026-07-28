import { useMemo, useState } from 'react'

import { HubSidebarPanel } from '@/components/live-hub-map/hub-sidebar-panel'
import { LiveHubFilters } from '@/components/live-hub-map/live-hub-filters'
import { LiveHubMapCanvas } from '@/components/live-hub-map/live-hub-map-canvas'
import { hubFilterTabs, mapHubs } from '@/lib/mock/live-hub'

export function LiveHubMapPage() {
  const [activeTab, setActiveTab] =
    useState<(typeof hubFilterTabs)[number]>('All Hubs')

  const filteredHubs = useMemo(() => {
    if (activeTab === 'Main Hub') {
      return mapHubs.filter((hub) => hub.type === 'main')
    }
    if (activeTab === 'Mini Hubs') {
      return mapHubs.filter((hub) => hub.type === 'mini')
    }
    return mapHubs
  }, [activeTab])

  return (
    <div className="flex flex-col gap-4">
      <LiveHubFilters activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <LiveHubMapCanvas hubs={filteredHubs} />
        <HubSidebarPanel hubs={filteredHubs} />
      </div>
    </div>
  )
}
