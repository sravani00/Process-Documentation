import React from 'react'
import { Home, Share2, Briefcase, ChevronRight, Flame } from 'lucide-react'

export function Sidebar({ currentDept, activeSopId, onSelectSop, onSelectDept }) {
  const isWarmup = currentDept === 'Warmup Services' || currentDept === 'IW Process' || currentDept === 'warmup-services'

  return (
    <aside className="sidebar">
      <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-dim)', padding: '0 8px', marginBottom: '12px' }}>
        Master Modules
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* Home Dashboard */}
        <div
          onClick={() => onSelectDept('Home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.875rem',
            background: currentDept === 'Home' ? '#2563eb' : 'var(--bg-tertiary)',
            color: currentDept === 'Home' ? '#ffffff' : 'var(--text-main)',
            transition: 'all 0.15s ease',
            boxShadow: currentDept === 'Home' ? '0 2px 8px rgba(37, 99, 235, 0.3)' : 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Home size={18} />
            <span>Home Dashboard</span>
          </div>
          {currentDept === 'Home' && <ChevronRight size={16} />}
        </div>

        {/* Affiliate Marketing Master Module */}
        <div
          onClick={() => onSelectDept('Affiliate Marketing')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.875rem',
            background: currentDept === 'Affiliate Marketing' ? '#2563eb' : 'var(--bg-tertiary)',
            color: currentDept === 'Affiliate Marketing' ? '#ffffff' : 'var(--text-main)',
            transition: 'all 0.15s ease',
            boxShadow: currentDept === 'Affiliate Marketing' ? '0 2px 8px rgba(37, 99, 235, 0.3)' : 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Share2 size={18} style={{ color: currentDept === 'Affiliate Marketing' ? '#ffffff' : '#2563eb' }} />
            <span>Affiliate Marketing</span>
          </div>
          {currentDept === 'Affiliate Marketing' && <ChevronRight size={16} />}
        </div>

        {/* Consulting Marketing Master Module */}
        <div
          onClick={() => onSelectDept('Consulting')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.875rem',
            background: currentDept === 'Consulting' || currentDept === 'Consulting Marketing' ? '#059669' : 'var(--bg-tertiary)',
            color: currentDept === 'Consulting' || currentDept === 'Consulting Marketing' ? '#ffffff' : 'var(--text-main)',
            transition: 'all 0.15s ease',
            boxShadow: currentDept === 'Consulting' || currentDept === 'Consulting Marketing' ? '0 2px 8px rgba(5, 150, 105, 0.3)' : 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Briefcase size={18} style={{ color: currentDept === 'Consulting' || currentDept === 'Consulting Marketing' ? '#ffffff' : '#059669' }} />
            <span>Consulting Marketing</span>
          </div>
          {(currentDept === 'Consulting' || currentDept === 'Consulting Marketing') && <ChevronRight size={16} />}
        </div>

        {/* IW Process - Warmup Services Master Module */}
        <div
          onClick={() => onSelectDept('Warmup Services')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.875rem',
            background: isWarmup ? '#ea580c' : 'var(--bg-tertiary)',
            color: isWarmup ? '#ffffff' : 'var(--text-main)',
            transition: 'all 0.15s ease',
            boxShadow: isWarmup ? '0 2px 8px rgba(234, 88, 12, 0.35)' : 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Flame size={18} style={{ color: isWarmup ? '#ffffff' : '#ea580c' }} />
            <span>IW Process (Warmup)</span>
          </div>
          {isWarmup && <ChevronRight size={16} />}
        </div>
      </div>
    </aside>
  )
}
