import React from 'react'
import { ArrowDown, Layers, Share2, Briefcase, Play, Users, Shield, Cpu, Flame, Calculator, Sparkles } from 'lucide-react'

export function MasterProcessFlow({ onSelectSop, onSelectDept }) {
  const masterFlowLanes = [
    {
      department: 'Affiliate Marketing',
      badge: 'CPA / CPL Model',
      icon: <Share2 size={18} />,
      color: '#2563eb',
      bgLight: 'rgba(37, 99, 235, 0.08)',
      borderColor: 'rgba(37, 99, 235, 0.25)',
      phases: [
        {
          name: 'CSM Phase',
          color: '#2563eb',
          icon: <Users size={14} />,
          steps: ['Partner Onboarding', 'Offer & Campaign Requirements']
        },
        {
          name: 'Deliverability Phase',
          color: '#d97706',
          icon: <Shield size={14} />,
          steps: ['Spam & Compliance Review', 'Audience & Domain Authentication']
        },
        {
          name: 'Operations Phase',
          color: '#7c3aed',
          icon: <Cpu size={14} />,
          steps: ['ESP Campaign Setup', 'Pre-Send QA & Seed Box Testing', 'Launch & Conversion Attribution']
        }
      ]
    },
    {
      department: 'Consulting Marketing',
      badge: 'B2B Advisory Model',
      icon: <Briefcase size={18} />,
      color: '#059669',
      bgLight: 'rgba(5, 150, 105, 0.08)',
      borderColor: 'rgba(5, 150, 105, 0.25)',
      phases: [
        {
          name: 'CSM Phase',
          color: '#059669',
          icon: <Users size={14} />,
          steps: ['Client Onboarding & Service Brief', 'Target ICP & Booking Funnel']
        },
        {
          name: 'Deliverability Phase',
          color: '#d97706',
          icon: <Shield size={14} />,
          steps: ['B2B Spam Check & Copy Review', 'DNS & Domain Authentication']
        },
        {
          name: 'Operations Phase',
          color: '#7c3aed',
          icon: <Cpu size={14} />,
          steps: ['ESP Campaign & Tag Injection', 'Seed QA & Funnel Testing', 'Dispatch & CRM Live Lead Sync']
        }
      ]
    },
    {
      department: 'Warmup Services (IW Process)',
      badge: 'Reputation & Human Seeds',
      icon: <Flame size={18} />,
      color: '#ea580c',
      bgLight: 'rgba(234, 88, 12, 0.08)',
      borderColor: 'rgba(234, 88, 12, 0.25)',
      phases: [
        {
          name: 'Phase 1: Discovery & Scoping',
          color: '#ea580c',
          icon: <Users size={14} />,
          steps: ['Lead Intake & History Audit', 'Seed Volume & Domain Scoping']
        },
        {
          name: 'Phase 2: Setup & Onboarding',
          color: '#d97706',
          icon: <Shield size={14} />,
          steps: ['Human Seed List Generation', 'Technical DNS & Postmaster Verify']
        },
        {
          name: 'Phase 3: Execution & Rotation',
          color: '#7c3aed',
          icon: <Cpu size={14} />,
          steps: ['Controlled Send Dispatch', 'Engagement Loop (Open, Read, Reply)', 'Monthly 10-20% Seed Rotation']
        }
      ]
    }
  ]

  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: '16px',
      padding: '28px 24px',
      marginBottom: '32px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layers size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
              Operational Lifecycle Map
            </h2>
          </div>
        </div>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '12px' }}>
          3 Master Modules Standardized
        </span>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
        Standardized three-phase operating model across all email service lines. Click any module below to open its dedicated single-page playbook.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '20px' }}>
        {masterFlowLanes.map((lane) => (
          <div
            key={lane.department}
            onClick={() => onSelectDept(lane.department.includes('Warmup') ? 'Warmup Services' : lane.department.includes('Consulting') ? 'Consulting' : 'Affiliate Marketing')}
            style={{
              background: 'var(--bg-tertiary)',
              border: `1px solid ${lane.borderColor}`,
              borderRadius: '14px',
              padding: '20px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: lane.color, fontWeight: 800, fontSize: '1rem' }}>
                {lane.icon}
                <span>{lane.department}</span>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: lane.color, background: lane.bgLight, padding: '2px 8px', borderRadius: '6px' }}>
                {lane.badge}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {lane.phases.map((ph, pIdx) => {
                const PhIcon = ph.icon
                return (
                  <div
                    key={pIdx}
                    style={{
                      background: 'var(--bg-secondary)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: ph.color, textTransform: 'uppercase', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {ph.icon}
                      <span>{ph.name}</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {ph.steps.map((st, sIdx) => (
                        <div key={sIdx} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: ph.color }} />
                          <span>{st}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
