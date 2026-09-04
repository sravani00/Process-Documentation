import React, { useState } from 'react'
import {
  Share2,
  Briefcase,
  Copy,
  Check,
  CheckSquare,
  Shield,
  FileText,
  UserCheck,
  Settings,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
  Zap,
  ArrowRight,
  Info,
  AlertCircle
} from 'lucide-react'

export function SOPDetail({ currentDept, sop, onSelectSop }) {
  const [copied, setCopied] = useState(false)
  const [checkedState, setCheckedState] = useState({})
  const [openDiscovery, setOpenDiscovery] = useState({ 1: false, 2: false, 3: false, 4: false, 5: false })
  const [openSteps, setOpenSteps] = useState({ 1: true, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false })

  const isAffiliate = currentDept === 'Affiliate Marketing' || (sop && (sop.module === 'Affiliate Marketing' || (sop.id && sop.id.startsWith('aff'))))
  
  const themeColor = isAffiliate ? '#2563eb' : '#059669'
  const themeBgLight = isAffiliate ? 'rgba(37, 99, 235, 0.08)' : 'rgba(5, 150, 105, 0.08)'
  const themeBorder = isAffiliate ? 'rgba(37, 99, 235, 0.25)' : 'rgba(5, 150, 105, 0.25)'
  const moduleTag = isAffiliate ? 'AFFILIATE MARKETING / CPA & CPL PROCESS' : 'CONSULTING MARKETING / B2B ADVISORY PIPELINE'
  const moduleTitle = isAffiliate ? 'Affiliate Marketing Operational Playbook' : 'Consulting Marketing Operational Playbook'
  const moduleSubtitle = isAffiliate
    ? 'Promote verified third-party offers, ensure strict compliance & authentication, configure ESP dispatch, and maximize conversion ROI.'
    : 'Promote specialized advisory solutions, target verified B2B decision-makers, and generate high-ticket discovery bookings & pipeline revenue.'

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleDiscovery = (id) => {
    setOpenDiscovery(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleStep = (stepNum) => {
    setOpenSteps(prev => ({ ...prev, [stepNum]: !prev[stepNum] }))
  }

  const toggleCheck = (idx) => {
    setCheckedState(prev => ({ ...prev, [idx]: !prev[idx] }))
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // 3 Core Pillars
  const affiliatePillars = [
    {
      title: 'Partner & Offer Intake',
      icon: UserCheck,
      badge: 'CSM Ownership',
      desc: 'Verify affiliate networks, commission triggers (CPA/CPL/CPS), conversion criteria, and landing page destination redirects.'
    },
    {
      title: 'Deliverability & Compliance',
      icon: Shield,
      badge: 'Deliverability Guardrails',
      desc: 'Enforce SPF/DKIM/DMARC authentication, audit HTML creative against spam triggers, and apply advertiser suppression lists.'
    },
    {
      title: 'ESP Execution & QA',
      icon: Settings,
      badge: 'Operations & Tracking',
      desc: 'Configure ESP sending infrastructure, inject subID tracking parameters, run seed inbox tests, and track real-time revenue.'
    }
  ]

  const consultingPillars = [
    {
      title: 'Client & Offer Intake',
      icon: UserCheck,
      badge: 'CSM Ownership',
      desc: 'Document advisory service scope, ICP criteria, target decision-maker personas, and primary call booking objectives.'
    },
    {
      title: 'B2B Deliverability & Data',
      icon: Shield,
      badge: 'Deliverability Guardrails',
      desc: 'Audit B2B lead lists for syntax and MX validation, configure dedicated sending mailboxes, and maintain pristine domain reputation.'
    },
    {
      title: 'Outreach & Lead Routing',
      icon: Settings,
      badge: 'Operations & CRM',
      desc: 'Set up calendar booking funnels, personalize B2B messaging copy, test seed boxes, and automatically sync leads to client CRM.'
    }
  ]

  // Discovery Questionnaire items
  const affiliateDiscovery = [
    {
      id: 1,
      q: 'What is the exact offer structure, payout model, and conversion action?',
      a: 'CSM documents the revenue model (CPA, CPL, CPS, or RevShare), the qualifying conversion action (e.g. double opt-in, application completed, payment processed), payout rate per action, cookie duration window, and geographic restrictions.'
    },
    {
      id: 2,
      q: 'What are the suppression lists, opt-out requirements, and FTC compliance files?',
      a: 'Ensure advertiser suppression files and network opt-out lists are received, formatted, and excluded. Confirm CAN-SPAM compliant advertiser physical address in the footer and RFC-8058 1-click unsubscribe headers.'
    },
    {
      id: 3,
      q: 'What are the creative assets, landing page URLs, and tracking subID parameters?',
      a: 'Collect approved HTML creative files, subject line variations, and destination links. Verify subID query parameters (e.g. {subid1}, {affiliate_id}, {campaign_id}) are correctly configured for conversion attribution.'
    },
    {
      id: 4,
      q: 'What are the sending domain authentication and volume throttling specifications?',
      a: 'Deliverability audits sending domain SPF (~all/-all), 2048-bit DKIM keys, and DMARC policy. Establish hourly throttling rates and daily volume ramp-up schedules based on domain reputation score.'
    },
    {
      id: 5,
      q: 'What is the Pre-Send QA and Seed Box Testing protocol before launch?',
      a: 'Operations dispatches test emails to seed accounts across major mailbox providers (Gmail, Yahoo, Outlook, Apple Mail). Verify 100% link accuracy, HTML responsive rendering, and spam score (<0.1%) before scheduling.'
    }
  ]

  const consultingDiscovery = [
    {
      id: 1,
      q: 'What is the consulting service offer, target ICP, and primary conversion goal?',
      a: 'Document the advisory value proposition, high-ticket consulting package, ideal customer profile (company size, annual revenue, B2B industry), target job titles (VP, Director, C-Suite), and conversion goal (booked discovery call or audit request).'
    },
    {
      id: 2,
      q: 'What are the booking calendar links, landing pages, and CRM routing workflows?',
      a: 'Verify direct scheduling links (Calendly, HubSpot, ChiliPiper), routing logic for sales reps, intake qualification questions, and automated CRM lead syncing (Salesforce, HubSpot, Pipedrive).'
    },
    {
      id: 3,
      q: 'What outreach copy guidelines and B2B deliverability standards apply?',
      a: 'Ensure plain-text or lightweight clean HTML copy with high personalization ({FirstName}, {Company}, {Industry}). Avoid aggressive sales triggers and ensure legitimate interest / B2B compliance.'
    },
    {
      id: 4,
      q: 'What sending infrastructure and mailbox warmup limits are configured?',
      a: 'Set up dedicated secondary consulting domains with complete SPF, DKIM, and DMARC records. Limit cold/nurture volume to 30–50 emails per inbox per day with natural sending intervals.'
    },
    {
      id: 5,
      q: 'What is the post-dispatch tracking and lead follow-up SLA?',
      a: 'Monitor open rates (>45%), reply rates (>5%), positive responses, and calendar bookings. Establish a strict 15-minute response SLA for incoming qualified discovery requests.'
    }
  ]

  // Sequential Steps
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
      ],
      deliverables: 'Completed Partner Brief & Commission Agreement'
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
      ],
      deliverables: 'Approved Creative Brief & Landing Page Specs'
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
      ],
      deliverables: 'Deliverability Approval Sign-off'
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
      ],
      deliverables: 'Validated Audience & DNS Record Audit'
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
      ],
      deliverables: 'ESP Campaign Draft & Injected SubIDs'
    },
    {
      step: '06',
      phase: 'Operations Phase',
      title: 'Pre-Send QA & Inbox Testing',
      icon: CheckSquare,
      color: '#7c3aed',
      bullets: [
        'Dispatch test emails to seed boxes (Gmail, Yahoo, Outlook, Apple).',
        'Verify desktop/mobile HTML rendering and click-through link tracking.',
        'Obtain final sign-off approval before scheduling dispatch.'
      ],
      deliverables: 'QA Checklist 100% Passed'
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
      ],
      deliverables: 'Live Campaign Monitoring & Final Performance Report'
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
      ],
      deliverables: 'Completed Client Brief & Scope Definition'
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
      ],
      deliverables: 'Approved ICP Specification & Calendar Funnel'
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
      ],
      deliverables: 'Deliverability Risk Score < 0.1%'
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
      ],
      deliverables: 'Validated Lead List & Verified DNS'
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
      ],
      deliverables: 'ESP Campaign Config & Tag Personalization'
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
      ],
      deliverables: 'Funnel Test Sign-off'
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
      ],
      deliverables: 'CRM Live Sync & Opportunity Pipeline'
    }
  ]

  const pillars = isAffiliate ? affiliatePillars : consultingPillars
  const discoveryItems = isAffiliate ? affiliateDiscovery : consultingDiscovery
  const steps = isAffiliate ? affiliateFlowSteps : consultingFlowSteps

  const masterChecklist = isAffiliate ? [
    'CSM intake form completed & partner details recorded in CRM',
    'Offer ID, payout model (CPA/CPL/CPS), and landing page redirects verified',
    'Suppression and opt-out files downloaded, formatted, and excluded',
    'HTML creative spam audit passed & FTC compliant footer verified',
    'Sending domain SPF, 2048-bit DKIM, and DMARC policies confirmed',
    'ESP campaign configured & dynamic tracking subIDs injected',
    'Pre-send seed inbox test passed on Gmail, Yahoo, and Outlook',
    'Campaign scheduled according to approved timezone and hourly throttle',
    'Real-time delivery monitoring active (>98% delivery rate, <1.5% bounce)'
  ] : [
    'Client intake completed & consulting service value proposition defined',
    'Target ICP (industry, company revenue, seniority) approved',
    'Booking calendar link, form fields, and automated CRM routing tested',
    'B2B outreach copy personalized & spam trigger keywords removed',
    'Secondary sending domains authenticated with SPF, DKIM, and DMARC',
    'Target contact list cleansed with syntax and MX records verified',
    'Seed inbox testing verified across major business email clients',
    'Sending volume throttled to 30–50 emails/day per mailbox',
    '15-minute response SLA established for incoming discovery bookings'
  ]

  const checkedCount = Object.values(checkedState).filter(Boolean).length
  const progressPercent = Math.round((checkedCount / masterChecklist.length) * 100)

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '80px', paddingTop: '10px' }}>
      
      {/* 1. HERO SECTION */}
      <section id="section-hero" style={{
        background: `linear-gradient(135deg, ${themeBgLight} 0%, rgba(255, 255, 255, 0.02) 100%)`,
        border: `1px solid ${themeBorder}`,
        borderRadius: '16px',
        padding: '36px 32px',
        marginBottom: '32px'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: themeBgLight,
          color: themeColor,
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '0.78rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: '14px'
        }}>
          {isAffiliate ? <Share2 size={14} /> : <Briefcase size={14} />}
          {moduleTag}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{
              fontSize: '2.3rem',
              fontWeight: 900,
              color: 'var(--text-main)',
              lineHeight: '1.2',
              marginBottom: '12px',
              letterSpacing: '-0.02em'
            }}>
              {moduleTitle}
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              lineHeight: '1.6',
              maxWidth: '820px',
              marginBottom: '22px'
            }}>
              {moduleSubtitle}
            </p>
          </div>

          <button
            onClick={handleCopyLink}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-main)',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}
          >
            {copied ? <Check size={16} color="#059669" /> : <Copy size={16} />}
            <span>{copied ? 'Copied' : 'Share SOP'}</span>
          </button>
        </div>

        {/* Action CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '22px' }}>
          <button
            onClick={() => scrollToSection('section-execution-steps')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 22px',
              background: themeColor,
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: `0 4px 14px ${themeColor}40`
            }}
          >
            <Layers size={16} />
            <span>Execution Steps (7 Phases)</span>
            <ArrowRight size={16} />
          </button>

          <button
            onClick={() => scrollToSection('section-discovery')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'var(--bg-secondary)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            <Sparkles size={16} color={themeColor} />
            <span>Discovery Questionnaire</span>
          </button>

          <button
            onClick={() => scrollToSection('section-checklist')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'var(--bg-secondary)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            <CheckSquare size={16} color="#059669" />
            <span>Launch Checklist</span>
          </button>
        </div>

        {/* 4 Metric Badges */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)'
        }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '12px 16px', borderRadius: '10px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>Revenue / Objective</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: themeColor, marginTop: '2px' }}>
              {isAffiliate ? 'CPA / CPL / CPS Conversions' : 'B2B Discovery Call Bookings'}
            </div>
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '12px 16px', borderRadius: '10px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>Authentication SLA</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
              SPF, DKIM, DMARC 100%
            </div>
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '12px 16px', borderRadius: '10px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>Delivery Standard</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: '#059669', marginTop: '2px' }}>
              &gt; 98.5% Inbox Placement
            </div>
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '12px 16px', borderRadius: '10px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>Bounce Rate Ceiling</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
              &lt; 1.5% Strict Limit
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE PILLARS SECTION */}
      <section style={{ marginBottom: '36px' }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: themeColor }}>
            OPERATIONAL FOUNDATION
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
            Core Pillars & Department Responsibilities
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {pillars.map((p, idx) => {
            const IconC = p.icon
            return (
              <div
                key={idx}
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: themeBgLight, color: themeColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconC size={22} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', background: 'var(--bg-tertiary)', color: 'var(--text-muted)', padding: '3px 8px', borderRadius: '6px' }}>
                    {p.badge}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {p.desc}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. DISCOVERY QUESTIONNAIRE SECTION (COLLAPSIBLE ACCORDIONS) */}
      <section id="section-discovery" style={{ marginBottom: '36px' }}>
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '28px 24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: themeColor }}>
                LEAD / DISCOVERY INTAKE
              </span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
                Discovery & Requirements Questionnaire
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Essential qualification and technical requirement questions. Click any question to reveal strategic guidance.
              </p>
            </div>

            <button
              onClick={() => {
                const allOpen = Object.values(openDiscovery).every(Boolean)
                const nextState = !allOpen
                setOpenDiscovery({ 1: nextState, 2: nextState, 3: nextState, 4: nextState, 5: nextState })
              }}
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '8px 14px',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--text-main)',
                cursor: 'pointer'
              }}
            >
              {Object.values(openDiscovery).every(Boolean) ? 'Collapse All' : 'Expand All'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {discoveryItems.map((item) => {
              const isOpen = !!openDiscovery[item.id]
              return (
                <div
                  key={item.id}
                  style={{
                    background: isOpen ? themeBgLight : 'var(--bg-tertiary)',
                    border: isOpen ? `1px solid ${themeColor}` : '1px solid var(--border-color)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div
                    onClick={() => toggleDiscovery(item.id)}
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '6px',
                        background: isOpen ? themeColor : 'var(--border-color)',
                        color: isOpen ? '#ffffff' : 'var(--text-dim)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        flexShrink: 0
                      }}>
                        0{item.id}
                      </span>
                      <h4 style={{
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        color: isOpen ? themeColor : 'var(--text-main)',
                        margin: 0
                      }}>
                        {item.q}
                      </h4>
                    </div>

                    <div style={{ color: isOpen ? themeColor : 'var(--text-dim)', display: 'flex', alignItems: 'center' }}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{
                      padding: '0 20px 18px 58px',
                      fontSize: '0.88rem',
                      color: 'var(--text-muted)',
                      lineHeight: '1.6',
                      borderTop: `1px solid ${themeColor}20`,
                      paddingTop: '12px'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        background: 'var(--bg-secondary)',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)'
                      }}>
                        <Info size={16} style={{ color: themeColor, flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '2px', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                            Strategic Answer & Requirements
                          </strong>
                          {item.a}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. SEQUENTIAL EXECUTION WORKFLOW */}
      <section id="section-execution-steps" style={{ marginBottom: '36px' }}>
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '28px 24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: themeColor }}>
                STEP-BY-STEP WORKFLOW
              </span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
                Sequential SOP Execution Steps
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Follow each stage sequentially from partner intake to final post-send reporting.
              </p>
            </div>

            <button
              onClick={() => {
                const allOpen = Object.values(openSteps).every(Boolean)
                const nextState = !allOpen
                setOpenSteps({ 1: nextState, 2: nextState, 3: nextState, 4: nextState, 5: nextState, 6: nextState, 7: nextState })
              }}
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '8px 14px',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--text-main)',
                cursor: 'pointer'
              }}
            >
              {Object.values(openSteps).every(Boolean) ? 'Collapse All Steps' : 'Expand All Steps'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {steps.map((st, idx) => {
              const IconComp = st.icon
              const isOpen = !!openSteps[idx + 1]

              return (
                <div
                  key={st.step}
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: isOpen ? `1px solid ${st.color}` : '1px solid var(--border-color)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div
                    onClick={() => toggleStep(idx + 1)}
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <span style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: st.color,
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        flexShrink: 0
                      }}>
                        {st.step}
                      </span>
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: st.color }}>
                          {st.phase}
                        </div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                          {st.title}
                        </h3>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <IconComp size={18} color={st.color} />
                      {isOpen ? <ChevronUp size={18} color="var(--text-dim)" /> : <ChevronDown size={18} color="var(--text-dim)" />}
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{
                      padding: '0 20px 20px 66px',
                      borderTop: '1px solid var(--border-color)',
                      paddingTop: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                        Action Items & SOP Tasks:
                      </div>
                      <ul style={{ paddingLeft: '18px', margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {st.bullets.map((b, bIdx) => (
                          <li key={bIdx} style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                            {b}
                          </li>
                        ))}
                      </ul>

                      <div style={{
                        marginTop: '6px',
                        padding: '10px 14px',
                        background: 'var(--bg-secondary)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.825rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <span style={{ color: 'var(--text-dim)', fontWeight: 600 }}>Key Deliverable / Output:</span>
                        <span style={{ color: st.color, fontWeight: 700 }}>{st.deliverables}</span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. DELIVERABILITY & COMPLIANCE SPECIFICATIONS */}
      <section style={{ marginBottom: '36px' }}>
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '28px 24px'
        }}>
          <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#059669' }}>
              TECHNICAL STANDARDS
            </span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
              Deliverability & Compliance Quality Matrix
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Mandatory DNS authentication and sending threshold specifications required for all campaigns.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
            <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#2563eb' }}>SPF Authentication</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>v=spf1 include:... ~all</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Strict SPF record authorization on all active sending subdomains.</p>
            </div>

            <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#7c3aed' }}>DKIM Signature</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>2048-Bit RSA Keys</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Cryptographic signature alignment matching the From header domain.</p>
            </div>

            <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#059669' }}>DMARC Policy</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>p=quarantine / reject</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Enforced DMARC policy protecting domain identity & Google/Yahoo rules.</p>
            </div>

            <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#d97706' }}>1-Click Unsubscribe</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>RFC-8058 Header</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Native 1-click unsubscribe header supporting instant consumer opt-out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LAUNCH SIGN-OFF CHECKLIST */}
      <section id="section-checklist">
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '28px 24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#059669' }}>
                QUALITY ASSURANCE
              </span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
                Pre-Launch Sign-Off Checklist
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Check off all mandatory gates before scheduling dispatch.
              </p>
            </div>

            <span style={{
              fontSize: '0.85rem',
              fontWeight: 800,
              color: progressPercent === 100 ? '#059669' : themeColor,
              background: progressPercent === 100 ? 'rgba(5, 150, 105, 0.12)' : themeBgLight,
              padding: '6px 14px',
              borderRadius: '20px',
              border: `1px solid ${progressPercent === 100 ? '#059669' : themeColor}30`
            }}>
              {checkedCount} of {masterChecklist.length} Checked ({progressPercent}%)
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '10px' }}>
            {masterChecklist.map((chk, idx) => {
              const isChecked = !!checkedState[idx]
              return (
                <div
                  key={idx}
                  onClick={() => toggleCheck(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: isChecked ? 'rgba(5, 150, 105, 0.08)' : 'var(--bg-tertiary)',
                    border: isChecked ? '1px solid #059669' : '1px solid var(--border-color)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    color: isChecked ? '#059669' : 'var(--text-main)',
                    fontWeight: isChecked ? 700 : 500,
                    transition: 'all 0.15s ease'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    style={{ accentColor: '#059669', width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <span>{chk}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    </div>
  )
}
