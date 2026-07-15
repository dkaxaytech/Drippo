import { PageHeader } from '@/components/layout/page-header'
import { ROUTES } from '@/lib/constants'

export function SubmissionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Submissions"
        description="Submission list and filters will be implemented in Phase 5."
        breadcrumbs={[
          { label: 'Dashboard', href: ROUTES.dashboard },
          { label: 'Submissions' },
        ]}
      />
    </div>
  )
}
