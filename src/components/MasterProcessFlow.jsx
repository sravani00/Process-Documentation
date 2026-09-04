import React from 'react'
import { ArrowDown, Layers, Share2, Briefcase, Play, Users, Shield, Cpu } from 'lucide-react'

export function MasterProcessFlow({ onSelectSop, onSelectDept }) {
  const masterFlowLanes = [
    {
      department: 'Affiliate Marketing',
      icon: <Share2 size={18} />,
      color: '#3b82f6',
      departments: [
        {
          name: 'CSM',
          color: '#60a5fa',
          icon: <Users size={14} />,
          nodes: [
            { name: 'Affiliate Partner Onboarding', sopId: 'aff-csm-onboarding' },
            { name: 'Offer & Campaign Requirements', sopId: 'aff-csm-requirements' }
          ]
        },
        {
          name: 'Deliverability',
          color: '#38bdf8',
          icon: <Shield size={14} />,
          nodes: [
            { name: 'Compliance & Deliverability Review', sopId: 'aff-deliv-compliance' },
            { name: 'Audience & Data Review', sopId: 'aff-deliv-data' }
          ]
        },
        {
          name: 'Operations',
          color: '#818cf8',
          icon: <Cpu size={14} />,
          nodes: [
            { name: 'Campaign Setup', sopId: 'aff-ops-setup' },
            { name: 'Creative & QA', sopId: 'aff-ops-creative-qa' },
            { name: 'Test & Launch', sopId: 'aff-ops-test-launch' }
          ]
        }
      ]
    },
    {
      department: 'Consulting',
      icon: <Briefcase size={18} />,
      color: '#10b981',
      departments: [
        {
          name: 'CSM',
          color: '#34d399',
          icon: <Users size={14} />,
          nodes: [
            { name: 'Consulting Client Onboarding', sopId: 'con-csm-onboarding' },
            { name: 'Service & Campaign Requirements', sopId: 'con-csm-requirements' }
          ]
        },
        {
          name: 'Deliverability',
          color: '#2dd4bf',
          icon: <Shield size={14} />,
          nodes: [
            { name: 'Audience & Data Review', sopId: 'con-deliv-data' },
            { name: 'Compliance & Deliverability Review', sopId: 'con-deliv-compliance' }
          ]
        },
        {
          name: 'Operations',
          color: '#4ade80',
          icon: <Cpu size={14} />,
          nodes: [
            { name: 'Campaign Setup', sopId: 'con-ops-setup' },
            { name: 'Creative & QA', sopId: 'con-ops-creative-qa' },
            { name: 'Test & Launch', sopId: 'con-ops-test-launch' },
            { name: 'Lead Tracking & Follow-up', sopId: 'con-ops-lead-tracking' }
          ]
        }
      ]
    }
  ]

  return (
    <div className="master-flow-card">
      <div className="master-flow-title">
        <Layers size={22} style={{ color: 'var(--accent-blue)' }} />
        <span>Process Documentation Lifecycle Map</span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
        Click any process stage below to open the corresponding Standard Operating Procedure (SOP).
      </p>

      <div className="master-pipeline">
        {masterFlowLanes.map((lane, laneIdx) => (
          <React.Fragment key={lane.department}>
            <div className="dept-lane">
              <div 
                className="dept-lane-header" 
                style={{ color: lane.color, cursor: 'pointer' }}
                onClick={() => onSelectDept(lane.department)}
              >
                {lane.icon}
                <span>Module: {lane.department}</span>
              </div>

              <div style={{ display: 'grid', gap: '12px', marginTop: '8px' }}>
                {lane.departments.map((subDept) => (
                  <div key={subDept.name} style={{ background: 'var(--bg-tertiary)', borderRadius: '8px', padding: '10px 12px', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: subDept.color, textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {subDept.icon}
                      <span>{subDept.name} Department</span>
                    </div>

                    <div className="lane-steps">
                      {subDept.nodes.map((node) => (
                        <div
                          key={node.sopId}
                          className="lane-node"
                          onClick={() => onSelectSop(node.sopId)}
                        >
                          <Play size={12} style={{ color: subDept.color }} />
                          <span>{node.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {laneIdx < masterFlowLanes.length - 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
                <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '50%', padding: '6px' }}>
                  <ArrowDown size={18} style={{ color: 'var(--accent-blue)' }} />
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
