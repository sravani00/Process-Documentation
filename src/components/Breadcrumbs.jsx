import React from 'react'
import { ChevronRight, Home } from 'lucide-react'

export function Breadcrumbs({ sop, onGoHome, onSelectDept }) {
  if (!sop) return null

  const moduleName = sop.module || (sop.id.startsWith('aff') ? 'Affiliate Marketing' : sop.id.startsWith('warmup') ? 'Warmup Services' : 'Consulting Marketing')
  const deptName = sop.department || 'Overview'

  return (
    <nav className="breadcrumbs" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
      <span className="breadcrumb-item" onClick={onGoHome} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
        <Home size={14} />
        Home
      </span>

      <span className="breadcrumb-separator">
        <ChevronRight size={14} />
      </span>

      <span className="breadcrumb-item" onClick={() => onSelectDept(moduleName)} style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--accent-blue)' }}>
        {moduleName}
      </span>

      <span className="breadcrumb-separator">
        <ChevronRight size={14} />
      </span>

      <span className="breadcrumb-item" style={{ fontWeight: 600 }}>
        {deptName}
      </span>

      <span className="breadcrumb-separator">
        <ChevronRight size={14} />
      </span>

      <span className="breadcrumb-item current" style={{ color: 'var(--text-main)', fontWeight: 700 }}>
        {sop.title}
      </span>
    </nav>
  )
}
