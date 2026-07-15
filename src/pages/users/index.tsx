import { Plus } from 'lucide-react'

import { DataTable } from '@/components/data-table/data-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants'
import { users } from '@/lib/mock/users'
import { userColumns } from '@/pages/users/columns'

const userFilters = [
  {
    columnId: 'status',
    label: 'Status',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Pending', value: 'pending' },
      { label: 'Inactive', value: 'inactive' },
    ],
  },
  {
    columnId: 'role',
    label: 'Role',
    options: [
      { label: 'Admin', value: 'admin' },
      { label: 'Teacher', value: 'teacher' },
      { label: 'Reviewer', value: 'reviewer' },
    ],
  },
]

export function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage platform users, roles, and account status."
        breadcrumbs={[
          { label: 'Dashboard', href: ROUTES.dashboard },
          { label: 'Users' },
        ]}
        actions={
          <Button>
            <Plus />
            Invite user
          </Button>
        }
      />

      <DataTable
        columns={userColumns}
        data={users}
        searchColumnId="name"
        searchPlaceholder="Search users..."
        filters={userFilters}
      />
    </div>
  )
}
