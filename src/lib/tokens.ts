export const designTokens = {
  colors: {
    background: '#f8fafc',
    foreground: '#0f172a',
    card: '#ffffff',
    primary: '#84cc16',
    primaryForeground: '#ffffff',
    mutedForeground: '#64748b',
    border: '#e2e8f0',
    sidebar: '#ffffff',
    sidebarForeground: '#64748b',
    success: '#22c55e',
    warning: '#f59e0b',
    destructive: '#ef4444',
  },
  radius: {
    sm: 'calc(var(--radius) - 4px)',
    md: 'calc(var(--radius) - 2px)',
    lg: 'var(--radius)',
    xl: 'calc(var(--radius) + 4px)',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
  },
  shadows: {
    card: 'var(--shadow-card)',
    elevated: 'var(--shadow-elevated)',
  },
} as const
