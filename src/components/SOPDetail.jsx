import React, { useState } from 'react'
import {
  Share2,
  Briefcase,
  Copy,
  Check,
  CheckSquare,
  ArrowDown,
  Sparkles,
  Shield,
  FileText,
  UserCheck,
  Settings,
  BarChart3
} from 'lucide-react'

export function SOPDetail({ currentDept, sop }) {
  const [copied, setCopied] = useState(false)
  const [checkedState, setCheckedState] = useState({})

  const isAffiliate = currentDept === 'Affiliate Marketing' || (sop && sop.module === 'Affiliate Marketing') || (sop && sop.id && sop.id.startsWith('aff'))
  const moduleTitle = isAffiliate ? 'Affiliate Marketing' : 'Consulting Marketing'

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleCheck = (idx) => {
    setCheckedState(prev => ({ ...prev, [idx]: !prev[idx] }))
  }

  const affiliateFlowSteps = [
    {
      step: '01',
      phase: 'CSM Phase',
      title: 'Partner Onboarding & Offer Intake',
      icon: UserCheck,
      color: '#2563eb',
      bullets: [
        'Collect affiliate partner, advertiser, and network contact details.',
        'Confirm commission structure (CPA / CPL / CPS) and conversion triggers.',
        'Define primary campaign objectives and target audience metrics.'
      ]
    },
    {
      step: '02',
      phase: 'CSM Phase',
      title: 'Offer & Landing Page Specs',
      icon: FileText,
      color: '#2563eb',
      bullets: [
        'Collect Offer ID, promo copy, landing page URL, and redirect links.',
        'Gather HTML creative assets, images, logos, and required disclaimers.',
        'Document suppression lists, geographic targeting, and sending volume.'
      ]
    },
    {
      step: '03',
      phase: 'Deliverability Phase',
      title: 'Deliverability & Compliance Review',
      icon: Shield,
      color: '#d97706',
      bullets: [
        'Audit HTML creative and subject line for B2B/B2C spam triggers.',
        'Test destination URL redirect chain and tracking domain health.',
        'Verify 1-click unsubscribe header compliance and FTC/CAN-SPAM rules.'
      ]
    },
    {
      step: '04',
      phase: 'Deliverability Phase',
      title: 'Audience & Domain Authentication',
      icon: Shield,
      color: '#d97706',
      bullets: [
        'Apply global suppressions, unsubscribes, and advertiser opt-out files.',
        'Verify sending domain SPF (~all/-all), DKIM keys, and DMARC policies.',
        'Confirm domain & IP sending reputation before queueing.'
      ]
    },
    {
      step: '05',
      phase: 'Operations Phase',
      title: 'ESP Campaign & Data Setup',
      icon: Settings,
      color: '#7c3aed',
      bullets: [
        'Configure From Name, From Email, Reply-to, and Subject line in ESP.',
        'Upload cleansed audience data and apply suppression exclusions.',
        'Inject tracking URLs, subIDs, and affiliate conversion parameters.'
      ]
    },
    {
      step: '06',
      phase: 'Operations Phase',
      title: 'Pre-Send QA & Inbox Testing',
      icon: CheckSquare,
      color: '#7c3aed',
      bullets: [
        'Dispatch test emails to seed boxes (Gmail, Yahoo, Outlook).',
        'Verify desktop/mobile HTML rendering and click-through link tracking.',
        'Obtain final sign-off approval before scheduling dispatch.'
      ]
    },
    {
      step: '07',
      phase: 'Operations Phase',
      title: 'Launch & Post-Send Tracking',
      icon: BarChart3,
      color: '#059669',
      bullets: [
        'Schedule and release campaign according to approved time zone.',
        'Monitor real-time delivery rate (>98%), opens, and bounce rate (<1.5%).',
        'Track affiliate conversions, revenue/commission, and generate final report.'
      ]
    }
  ]

  const consultingFlowSteps = [
    {
      step: '01',
      phase: 'CSM Phase',
      title: 'Client Onboarding & Service Definition',
      icon: UserCheck,
      color: '#059669',
      bullets: [
        'Collect client company details, consulting specialization, and key contacts.',
        'Document service value proposition, target customer pain points, and outcome.',
        'Define campaign goal (Discovery calls, consultation bookings, lead forms).'
      ]
    },
    {
      step: '02',
      phase: 'CSM Phase',
      title: 'ICP & Campaign Requirements',
      icon: FileText,
      color: '#059669',
      bullets: [
        'Define Ideal Customer Profile (ICP: B2B company size, job titles, seniority).',
        'Collect consultation booking calendar URL or contact form landing page.',
        'Document outreach messaging guidelines and client approval rules.'
      ]
    },
    {
      step: '03',
      phase: 'Deliverability Phase',
      title: 'Service & Content Spam Check',
      icon: Shield,
      color: '#d97706',
      bullets: [
        'Inspect email copy and subject line for B2B spam keywords.',
        'Validate calendar booking link and contact form landing page accessibility.',
        'Ensure sender address and physical business address compliance.'
      ]
    },
    {
      step: '04',
      phase: 'Deliverability Phase',
      title: 'B2B Audience & SPF/DKIM Validation',
      icon: Shield,
      color: '#d97706',
      bullets: [
        'Verify target B2B list alignment with approved ICP definition.',
        'Apply global opt-outs, client suppressions, and previous-contact lists.',
        'Verify sending domain SPF, DKIM alignment, and DMARC enforcement.'
      ]
    },
    {
      step: '05',
      phase: 'Operations Phase',
      title: 'ESP Campaign Setup & Messaging',
      icon: Settings,
      color: '#7c3aed',
      bullets: [
        'Configure From Name, From Email, Reply-to, Subject line, and preview text.',
        'Upload verified B2B target contact list into selected ESP.',
        'Inject calendar booking CTA link and custom personalization tags.'
      ]
    },
    {
      step: '06',
      phase: 'Operations Phase',
      title: 'CTA Funnel Test & Seed QA',
      icon: CheckSquare,
      color: '#7c3aed',
      bullets: [
        'Test complete conversion path: Email CTA → Landing Page → Booking Form.',
        'Send test emails to seed inboxes and verify mobile rendering.',
        'Obtain client sign-off approval before scheduling.'
      ]
    },
    {
      step: '07',
      phase: 'Operations Phase',
      title: 'Dispatch, CRM Lead Tracking & ROI',
      icon: BarChart3,
      color: '#059669',
      bullets: [
        'Release outreach campaign for dispatch and monitor initial sending.',
        'Sync consultation requests & lead submissions directly to client CRM.',
        'Track qualified leads, booked discovery calls, and campaign ROI.'
      ]
    }
  ]

  const steps = isAffiliate ? affiliateFlowSteps : consultingFlowSteps

  const masterChecklist = isAffiliate ? [
    'CSM intake & partner details recorded',
    'Offer ID & landing page redirect tested',
    'Deliverability spam check & SPF/DKIM passed',
    'Suppression & unsubscribe list applied',
    'ESP setup & tracking subIDs injected',
    'Seed inbox test passed on Gmail/Yahoo/Outlook',
    'Campaign launched & conversion tracking active'
  ] : [
    'Client intake & consulting service defined',
    'ICP criteria & target job titles approved',
    'Booking calendar link & form URL verified',
    'B2B spam check & SPF/DKIM alignment passed',
    'ESP setup & CTA personalization verified',
    'Seed box test & booking funnel test passed',
    'Campaign launched & CRM lead sync active'
  ]

  const checkedCount = Object.values(checkedState).filter(Boolean).length
  const progressPercent = Math.round((checkedCount / masterChecklist.length) * 100)

  return (
    <div style={{ maxWidth: '840px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Banner */}
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: isAffiliate ? 'rgba(37, 99, 235, 0.1)' : 'rgba(5, 150, 105, 0.1)', color: isAffiliate ? '#2563eb' : '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {isAffiliate ? <Share2 size={22} /> : <Briefcase size={22} />}
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#2563eb' }}>
                Flowchart Process • Sequential SOP
              </span>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {moduleTitle} Flowchart SOP
              </h1>
            </div>
          </div>

          <button onClick={handleCopyLink} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-tertiary)', color: 'var(--text-main)', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>
            {copied ? <Check size={14} color="#059669" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Share SOP'}</span>
          </button>
        </div>

        {/* 3-Phase Responsibility Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
          <div style={{ padding: '10px', background: 'rgba(37, 99, 235, 0.08)', borderRadius: '8px', border: '1px solid rgba(37, 99, 235, 0.2)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>Phase 1</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '2px' }}>CSM Intake</div>
          </div>
          <div style={{ padding: '10px', background: 'rgba(217, 119, 6, 0.08)', borderRadius: '8px', border: '1px solid rgba(217, 119, 6, 0.2)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#d97706', textTransform: 'uppercase' }}>Phase 2</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '2px' }}>Deliverability</div>
          </div>
          <div style={{ padding: '10px', background: 'rgba(124, 58, 237, 0.08)', borderRadius: '8px', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#7c3aed', textTransform: 'uppercase' }}>Phase 3</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '2px' }}>Operations</div>
          </div>
        </div>
      </div>

      {/* Main Process Workflow Diagram */}
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '20px' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={16} color="#2563eb" /> Visual Workflow Diagram
        </div>
        <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
          <img
            src={isAffiliate ? "/images/affiliate-workflow.png" : "/images/consulting-pipeline.png"}
            alt={`${moduleTitle} Flowchart`}
            style={{ maxWidth: '100%', maxHeight: '380px', objectFit: 'contain', borderRadius: '8px' }}
          />
        </div>
      </div>

      {/* Sequential Flowchart Step Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-dim)', paddingLeft: '4px' }}>
          Sequential Execution Steps (Order of Execution)
        </div>

        {steps.map((st, idx) => {
          const IconComp = st.icon
          const isLast = idx === steps.length - 1

          return (
            <React.Fragment key={st.step}>
              <div style={{ background: 'var(--bg-secondary)', border: `1px solid ${st.color}40`, borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '8px', background: st.color, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem' }}>
                      {st.step}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>{st.phase}</div>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)' }}>{st.title}</h3>
                    </div>
                  </div>
                  <IconComp size={20} color={st.color} />
                </div>

                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {st.bullets.map((b, bIdx) => (
                    <li key={bIdx} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {!isLast && (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }}>
                    <ArrowDown size={14} />
                  </div>
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Deliverability Technical Reference */}
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '20px' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={16} color="#059669" /> Technical Deliverability Reference
        </div>
        <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
          <img
            src="/images/deliverability-banner.png"
            alt="Technical Deliverability Specification"
            style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px' }}
          />
        </div>
      </div>

      {/* Verification Checklist */}
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckSquare size={18} color="#059669" /> Launch Sign-off Checklist
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#059669', background: 'rgba(5, 150, 105, 0.1)', padding: '4px 10px', borderRadius: '16px' }}>
            {progressPercent}% Passed
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '8px' }}>
          {masterChecklist.map((chk, idx) => {
            const isChecked = !!checkedState[idx]
            return (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: isChecked ? 'rgba(5, 150, 105, 0.1)' : 'var(--bg-tertiary)',
                  border: isChecked ? '1px solid #059669' : '1px solid var(--border-color)',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  color: isChecked ? '#059669' : 'var(--text-main)',
                  fontWeight: isChecked ? 700 : 500
                }}
              >
                <input type="checkbox" checked={isChecked} onChange={() => {}} style={{ accentColor: '#059669' }} />
                <span>{chk}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
