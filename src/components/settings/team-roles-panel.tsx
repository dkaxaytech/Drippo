import { UserPlus } from 'lucide-react'

import { RoleCardItem } from '@/components/settings/role-card'
import { Button } from '@/components/ui/button'
import { teamRoles } from '@/lib/mock/settings'

export function TeamRolesPanel() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Team & Roles
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage admin roles and team member access across DRIPPO.
          </p>
        </div>

        <Button className="h-10 shrink-0 rounded-full bg-[#84cc16] px-4 text-sm font-semibold text-white hover:bg-[#65a30d]">
          <UserPlus className="size-4" />
          Invite Member
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {teamRoles.map((role) => (
          <RoleCardItem key={role.id} role={role} />
        ))}
      </div>
    </div>
  )
}
