import { Button } from '@/components/ui/button'
import { designTokens } from '@/lib/tokens'

function ColorSwatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="h-16" style={{ backgroundColor: value }} />
      <div className="p-3">
        <p className="text-sm font-medium text-foreground">{name}</p>
        <p className="mt-0.5 font-mono text-xs text-muted-foreground">{value}</p>
      </div>
    </div>
  )
}

function TypeSample({
  label,
  className,
  children,
}: {
  label: string
  className: string
  children: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card">
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className={className}>{children}</p>
    </div>
  )
}

export function ThemePage() {
  const colorEntries = Object.entries(designTokens.colors)

  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm font-medium text-muted-foreground">Phase 1</p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Design Tokens
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Theme variables mapped from the Figma design system. These tokens power
          all shadcn/ui components and layout surfaces.
        </p>
      </header>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Color palette</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {colorEntries.map(([name, value]) => (
            <ColorSwatch key={name} name={name} value={value} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Typography</h3>
        <div className="grid gap-4 lg:grid-cols-2">
          <TypeSample label="Page title" className="text-3xl font-semibold tracking-tight">
            Super Admin Dashboard
          </TypeSample>
          <TypeSample label="Section title" className="text-lg font-semibold">
            Recent submissions
          </TypeSample>
          <TypeSample label="Body" className="text-sm">
            Manage users, submissions, and grading workflows from one place.
          </TypeSample>
          <TypeSample label="Caption" className="text-xs text-muted-foreground">
            Last updated 2 hours ago
          </TypeSample>
          <TypeSample label="Metric" className="text-4xl font-bold tabular-nums">
            12,847
          </TypeSample>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Spacing</h3>
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex flex-wrap items-end gap-6">
            {Object.entries(designTokens.spacing).map(([name, value]) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <div
                  className="rounded bg-primary"
                  style={{ width: value, height: value }}
                />
                <span className="font-mono text-xs text-muted-foreground">
                  {name} ({value})
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Border radius</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(designTokens.radius).map(([name]) => (
            <div
              key={name}
              className="flex h-24 items-center justify-center rounded-xl border border-dashed border-border bg-card text-sm font-medium shadow-card"
              style={{ borderRadius: `var(--radius-${name})` }}
            >
              radius-{name}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Shadows</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <p className="text-sm font-medium">shadow-card</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Default card elevation
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-elevated">
            <p className="text-sm font-medium">shadow-elevated</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Dropdowns and popovers
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Buttons</h3>
        <div className="flex flex-wrap gap-3 rounded-xl border border-border bg-card p-6 shadow-card">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Sidebar preview</h3>
        <div className="flex overflow-hidden rounded-xl border border-border shadow-card">
          <aside className="w-56 bg-sidebar p-4 text-sidebar-foreground">
            <p className="text-sm font-semibold">DRIPPO</p>
            <nav className="mt-4 space-y-1">
              <div className="rounded-lg bg-sidebar-primary px-3 py-2 text-sm font-medium text-sidebar-primary-foreground">
                Dashboard
              </div>
              <div className="rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70">
                Users
              </div>
              <div className="rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70">
                Submissions
              </div>
            </nav>
          </aside>
          <div className="flex-1 bg-background p-6">
            <p className="text-sm text-muted-foreground">
              Main content area on <code className="text-foreground">bg-background</code>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
