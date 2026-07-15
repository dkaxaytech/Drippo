import { Download, FileText, Plus, Users } from 'lucide-react'
import type { ReactNode } from 'react'

import { StatCard } from '@/components/dashboard/stat-card'
import { PageHeader } from '@/components/layout/page-header'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ROUTES } from '@/lib/constants'

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  )
}

export function ComponentsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Components"
        description="Shared UI building blocks used across the admin dashboard. Reused in dashboard, tables, and settings pages."
        breadcrumbs={[
          { label: 'Dashboard', href: ROUTES.dashboard },
          { label: 'Components' },
        ]}
        actions={
          <>
            <Button variant="outline">
              <Download />
              Export
            </Button>
            <Button>
              <Plus />
              Add new
            </Button>
          </>
        }
      />

      <Separator />

      <Section title="Page header" description="Title, breadcrumbs, and action slot.">
        <Card>
          <CardContent className="pt-6">
            <PageHeader
              title="Users"
              description="Manage platform users and their roles."
              breadcrumbs={[
                { label: 'Dashboard', href: ROUTES.dashboard },
                { label: 'Users' },
              ]}
              actions={<Button size="sm">Invite user</Button>}
            />
          </CardContent>
        </Card>
      </Section>

      <Section title="Stat cards" description="Metric summaries for dashboard overview.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total users"
            value="12,847"
            change={{ value: 12.5, label: 'vs last month' }}
            icon={Users}
          />
          <StatCard
            title="Submissions"
            value="3,291"
            change={{ value: 8.2, label: 'vs last month' }}
            icon={FileText}
          />
          <StatCard
            title="Graded today"
            value="486"
            change={{ value: -2.4, label: 'vs yesterday' }}
            icon={FileText}
          />
          <StatCard
            title="Active sessions"
            value="128"
            change={{ value: 4.1, label: 'vs last hour' }}
            icon={Users}
          />
        </div>
      </Section>

      <Section title="Buttons">
        <Card>
          <CardContent className="flex flex-wrap gap-3 pt-6">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </CardContent>
        </Card>
      </Section>

      <Section title="Badges">
        <Card>
          <CardContent className="flex flex-wrap gap-2 pt-6">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Active</Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="destructive">Rejected</Badge>
            <Badge variant="outline">Outline</Badge>
          </CardContent>
        </Card>
      </Section>

      <Section title="Cards">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>Latest grading events across the platform.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                24 submissions graded in the last hour.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">
                View all
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User profile</CardTitle>
              <CardDescription>Avatar and account summary.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarFallback>DK</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">Dhinesh Kumar</p>
                <p className="text-sm text-muted-foreground">admin@drippo.com</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title="Form controls">
        <Card>
          <CardContent className="grid gap-4 pt-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground" htmlFor="demo-input">
                Input
              </label>
              <Input id="demo-input" placeholder="Search users..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground" htmlFor="demo-select">
                Select
              </label>
              <Select defaultValue="all">
                <SelectTrigger id="demo-select">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </Section>
    </div>
  )
}
