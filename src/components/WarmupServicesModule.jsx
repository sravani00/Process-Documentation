import React, { useState } from 'react'
import {
  Flame,
  Shield,
  Users,
  CheckCircle,
  AlertTriangle,
  Info,
  Layers,
  Calculator,
  Zap,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  ArrowRight,
  FileCheck,
  RefreshCw,
  Briefcase
} from 'lucide-react'
import {
  warmupPricingMatrix,
  supportTiers,
  onboardingSteps
} from '../data/warmupSops'

export function WarmupServicesModule({ onSelectSop, onNavigateDeliverability }) {
  // Pricing Calculator State
  const [sendsPerDay, setSendsPerDay] = useState(10)
  const [seedListSize, setSeedListSize] = useState(3000)
  const [domainCount, setDomainCount] = useState(1)
  const [showMatrix, setShowMatrix] = useState(false)

  // Onboarding Step State (all openable/collapsible)
  const [openSteps, setOpenSteps] = useState({ 1: true, 2: false, 3: false, 4: false, 5: false })

  // Discovery Questionnaire collapsible state
  const [openDiscovery, setOpenDiscovery] = useState({ 1: false, 2: false, 3: false, 4: false, 5: false })

  const allDiscoveryOpen = Object.values(openDiscovery).every(Boolean)
  const allStepsOpen = Object.values(openSteps).every(Boolean)
  const allGlobalOpen = allDiscoveryOpen && allStepsOpen

  const toggleDiscovery = (id) => {
    setOpenDiscovery(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAllDiscovery = () => {
    const nextState = !allDiscoveryOpen
    setOpenDiscovery({ 1: nextState, 2: nextState, 3: nextState, 4: nextState, 5: nextState })
  }

  const toggleAllSteps = () => {
    const nextState = !allStepsOpen
    setOpenSteps({ 1: nextState, 2: nextState, 3: nextState, 4: nextState, 5: nextState })
  }

  const toggleAllGlobal = () => {
    const nextState = !allGlobalOpen
    setOpenDiscovery({ 1: nextState, 2: nextState, 3: nextState, 4: nextState, 5: nextState })
    setOpenSteps({ 1: nextState, 2: nextState, 3: nextState, 4: nextState, 5: nextState })
  }

  // Price Calculation
  const baseRate = warmupPricingMatrix.rates[sendsPerDay]?.[seedListSize] || 2145
  const totalPrice = baseRate * domainCount

  // Unlocked Support Tier
  const unlockedTier = totalPrice >= 1500
    ? supportTiers[2]
    : totalPrice >= 1000
    ? supportTiers[1]
    : supportTiers[0]

  const toggleStep = (stepNum) => {
    setOpenSteps(prev => ({ ...prev, [stepNum]: !prev[stepNum] }))
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '80px', paddingTop: '10px' }}>
      
      {/* 1. HERO SECTION */}
      <section id="section-hero" style={{
        background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.08) 0%, rgba(37, 99, 235, 0.05) 100%)',
        border: '1px solid rgba(234, 88, 12, 0.25)',
        borderRadius: '16px',
        padding: '36px 32px',
        marginBottom: '32px'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(234, 88, 12, 0.12)',
          color: '#ea580c',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '0.78rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: '14px'
        }}>
          <Flame size={14} />
          WARMUP SERVICES / IW PROCESS
        </div>

        <h1 style={{
          fontSize: '2.4rem',
          fontWeight: 900,
          color: 'var(--text-main)',
          lineHeight: '1.2',
          marginBottom: '12px',
          letterSpacing: '-0.02em'
        }}>
          Build a stronger sending reputation
        </h1>

        <p style={{
          fontSize: '1.05rem',
          color: 'var(--text-muted)',
          lineHeight: '1.6',
          maxWidth: '820px',
          marginBottom: '22px'
        }}>
          Human-based seed accounts, natural engagement, and reputation guidance to help establish and strengthen positive inbox signals.
        </p>

        {/* Primary Action CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '22px' }}>
          <button
            onClick={() => scrollToSection('section-pricing')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 22px',
              background: '#ea580c',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(234, 88, 12, 0.3)'
            }}
          >
            <Calculator size={16} />
            <span>Explore Pricing</span>
            <ArrowRight size={16} />
          </button>

          <button
            onClick={() => scrollToSection('section-how-it-works')}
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
            <Layers size={16} color="#ea580c" />
            <span>How It Works (5 Steps)</span>
          </button>

          <button
            onClick={toggleAllGlobal}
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
            <Layers size={16} color="#ea580c" />
            <span>{allGlobalOpen ? 'Collapse All Sections' : 'Expand All Sections'}</span>
          </button>
        </div>

        {/* Trust Statement */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          paddingTop: '16px',
          borderTop: '1px solid rgba(234, 88, 12, 0.15)',
          fontSize: '0.825rem',
          color: 'var(--text-muted)',
          fontWeight: 600
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle size={15} color="#ea580c" />
            Human-based seed network
          </span>
          <span>•</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle size={15} color="#ea580c" />
            Natural engagement
          </span>
          <span>•</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle size={15} color="#ea580c" />
            Reputation guidance (based on selected plan)
          </span>
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section id="section-what-we-do" style={{ marginBottom: '36px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
            What We Do
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Warmup combines a human-based seed network with reputation guidance to help establish and strengthen positive inbox signals.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '22px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(234, 88, 12, 0.1)', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
              <Users size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '6px' }}>
              Human-based seed accounts
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
              No bots or automated engagement. Our seed network is built around genuine, human-based accounts.
            </p>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '22px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
              <Zap size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '6px' }}>
              Natural engagement
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
              Engagement happens naturally from real devices instead of synthetic bot-driven interactions.
            </p>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '22px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(5, 150, 105, 0.1)', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
              <Shield size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '6px' }}>
              Strategy + seeds
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
              Seed-list support combined with reputation guidance, based on the selected package.
            </p>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-tertiary)',
          borderLeft: '4px solid #ea580c',
          padding: '14px 18px',
          borderRadius: '0 8px 8px 0',
          fontSize: '0.85rem',
          color: 'var(--text-main)',
          lineHeight: '1.5'
        }}>
          <strong>Important:</strong> Warmup is more than a seed list. We help establish positive inbox signals while providing guidance on sending strategy and domain reputation, <em>based on the selected package</em>.
        </div>
      </section>

      {/* 3. WHY WE'RE DIFFERENT */}
      <section id="section-different" style={{ marginBottom: '36px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
            Why We’re Different
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Comparing traditional bot-driven seed lists against Resolute’s human reputation system.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '8px' }}>
              Traditional Approach
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '12px' }}>
              Seed List Only
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.825rem', color: 'var(--text-muted)', margin: 0 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#ef4444', fontWeight: 800 }}>✕</span>
                <span>Automated bot accounts running on datacenter servers</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#ef4444', fontWeight: 800 }}>✕</span>
                <span>Synchronized opens easily flagged by Google heuristics</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#ef4444', fontWeight: 800 }}>✕</span>
                <span>Zero sending strategy or domain health guidance</span>
              </li>
            </ul>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.04) 0%, rgba(37, 99, 235, 0.04) 100%)',
            border: '2px solid #ea580c',
            borderRadius: '12px',
            padding: '20px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#ea580c', marginBottom: '8px' }}>
              Resolute Warmup Services
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '12px' }}>
              Human Seeds + Natural Engagement + Strategy
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.825rem', color: 'var(--text-main)', margin: 0 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={15} color="#ea580c" />
                <span><strong>Real people:</strong> Human-based seed accounts, not bot interactions.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={15} color="#ea580c" />
                <span><strong>Natural engagement:</strong> Interactions from real devices.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={15} color="#ea580c" />
                <span><strong>Strategy + seeds:</strong> Strategic input on inbox behavior (based on plan).</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. DISCOVERY QUESTIONNAIRE */}
      <section id="section-discovery" style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#ea580c',
              letterSpacing: '0.06em',
              marginBottom: '4px'
            }}>
              Discovery Framework
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 6px 0' }}>
              Discovery Questionnaire
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
              The goal of discovery is to understand the customer’s reputation problem, sending setup, and the number of domains that need support.
            </p>
          </div>

          <button
            onClick={toggleAllDiscovery}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '8px 14px',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--text-main)',
              cursor: 'pointer'
            }}
          >
            {allDiscoveryOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            <span>{allDiscoveryOpen ? 'Collapse All Questions' : 'Expand All Questions'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Item 1 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: openDiscovery[1] ? '1px solid #ea580c' : '1px solid var(--border-color)',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            transition: 'all 0.15s ease'
          }}>
            <div
              onClick={() => toggleDiscovery(1)}
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: openDiscovery[1] ? 'rgba(234, 88, 12, 0.02)' : 'transparent'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{
                    background: 'rgba(234, 88, 12, 0.12)',
                    color: '#ea580c',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    padding: '2px 7px',
                    borderRadius: '5px'
                  }}>
                    01
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)' }}>
                    Current Challenge
                  </span>
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                  What deliverability or domain-reputation issue are you seeing?
                </h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: openDiscovery[1] ? '#ea580c' : 'var(--text-dim)',
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0
              }}>
                <span>{openDiscovery[1] ? 'Hide Answer' : 'View Answer'}</span>
                {openDiscovery[1] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {openDiscovery[1] && (
              <div style={{ padding: '0 20px 16px 20px' }}>
                <div style={{
                  background: 'var(--bg-tertiary)',
                  borderLeft: '3px solid #ea580c',
                  padding: '12px 14px',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: 'var(--text-main)' }}>Strategic Answer / Focus: </strong>
                  Identifies whether warmup alone is sufficient or if hands-on deliverability remediation is required (e.g. Gmail spam folder placement, low open rates on new subdomains, recovering from a bad send, or establishing a new domain reputation).
                </div>
              </div>
            )}
          </div>

          {/* Item 2 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: openDiscovery[2] ? '1px solid #2563eb' : '1px solid var(--border-color)',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            transition: 'all 0.15s ease'
          }}>
            <div
              onClick={() => toggleDiscovery(2)}
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: openDiscovery[2] ? 'rgba(37, 99, 235, 0.02)' : 'transparent'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{
                    background: 'rgba(37, 99, 235, 0.12)',
                    color: '#2563eb',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    padding: '2px 7px',
                    borderRadius: '5px'
                  }}>
                    02
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)' }}>
                    Domain Setup
                  </span>
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                  How many sending domains need support? Are they new or established?
                </h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: openDiscovery[2] ? '#2563eb' : 'var(--text-dim)',
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0
              }}>
                <span>{openDiscovery[2] ? 'Hide Answer' : 'View Answer'}</span>
                {openDiscovery[2] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {openDiscovery[2] && (
              <div style={{ padding: '0 20px 16px 20px' }}>
                <div style={{
                  background: 'var(--bg-tertiary)',
                  borderLeft: '3px solid #2563eb',
                  padding: '12px 14px',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: 'var(--text-main)' }}>Strategic Answer / Focus: </strong>
                  Determines the baseline warmup ramp-up schedule and seed distribution. New domains require a gradual ramp-up velocity; established domains with low reputation require seed stabilization and authentication audit (SPF, DKIM, DMARC).
                </div>
              </div>
            )}
          </div>

          {/* Item 3 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: openDiscovery[3] ? '1px solid #059669' : '1px solid var(--border-color)',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            transition: 'all 0.15s ease'
          }}>
            <div
              onClick={() => toggleDiscovery(3)}
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: openDiscovery[3] ? 'rgba(5, 150, 105, 0.02)' : 'transparent'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{
                    background: 'rgba(5, 150, 105, 0.12)',
                    color: '#059669',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    padding: '2px 7px',
                    borderRadius: '5px'
                  }}>
                    03
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)' }}>
                    Sending Volume
                  </span>
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                  What is your current and expected sending volume?
                </h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: openDiscovery[3] ? '#059669' : 'var(--text-dim)',
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0
              }}>
                <span>{openDiscovery[3] ? 'Hide Answer' : 'View Answer'}</span>
                {openDiscovery[3] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {openDiscovery[3] && (
              <div style={{ padding: '0 20px 16px 20px' }}>
                <div style={{
                  background: 'var(--bg-tertiary)',
                  borderLeft: '3px solid #059669',
                  padding: '12px 14px',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: 'var(--text-main)' }}>Strategic Answer / Focus: </strong>
                  Determines the optimal seed list package. We recommend a <strong>minimum of 3,000 seeds</strong> for stable positive inbox signals, with <strong>5,000 seeds</strong> selected when faster domain stabilization or distressed recovery is desired.
                </div>
              </div>
            )}
          </div>

          {/* Item 4 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: openDiscovery[4] ? '1px solid #8b5cf6' : '1px solid var(--border-color)',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            transition: 'all 0.15s ease'
          }}>
            <div
              onClick={() => toggleDiscovery(4)}
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: openDiscovery[4] ? 'rgba(139, 92, 246, 0.02)' : 'transparent'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{
                    background: 'rgba(139, 92, 246, 0.12)',
                    color: '#8b5cf6',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    padding: '2px 7px',
                    borderRadius: '5px'
                  }}>
                    04
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)' }}>
                    Previous Warmup
                  </span>
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                  Have you used a warmup service before? If yes, what was the experience?
                </h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: openDiscovery[4] ? '#8b5cf6' : 'var(--text-dim)',
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0
              }}>
                <span>{openDiscovery[4] ? 'Hide Answer' : 'View Answer'}</span>
                {openDiscovery[4] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {openDiscovery[4] && (
              <div style={{ padding: '0 20px 16px 20px' }}>
                <div style={{
                  background: 'var(--bg-tertiary)',
                  borderLeft: '3px solid #8b5cf6',
                  padding: '12px 14px',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: 'var(--text-main)' }}>Strategic Answer / Focus: </strong>
                  Identifies past exposure to automated bot networks or heuristic spam filtering. Ensures sender practices shift to authentic human devices and realistic subscriber engagement patterns.
                </div>
              </div>
            )}
          </div>

          {/* Item 5 */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: openDiscovery[5] ? '1px solid #d97706' : '1px solid var(--border-color)',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            transition: 'all 0.15s ease'
          }}>
            <div
              onClick={() => toggleDiscovery(5)}
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: openDiscovery[5] ? 'rgba(217, 119, 6, 0.02)' : 'transparent'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{
                    background: 'rgba(217, 119, 6, 0.12)',
                    color: '#d97706',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    padding: '2px 7px',
                    borderRadius: '5px'
                  }}>
                    05
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)' }}>
                    Reputation History
                  </span>
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                  Please share Google Postmaster reputation/spam-rate snapshots, ideally for the last 120 days.
                </h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: openDiscovery[5] ? '#d97706' : 'var(--text-dim)',
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0
              }}>
                <span>{openDiscovery[5] ? 'Hide Answer' : 'View Answer'}</span>
                {openDiscovery[5] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {openDiscovery[5] && (
              <div style={{ padding: '0 20px 16px 20px' }}>
                <div style={{
                  background: 'var(--bg-tertiary)',
                  borderLeft: '3px solid #d97706',
                  padding: '12px 14px',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: 'var(--text-main)' }}>Strategic Answer / Focus: </strong>
                  Evaluates historical IP/Domain reputation and spam complaint rates (&lt;0.10% threshold). Note: Postmaster operates with a <strong>48-hour data lag</strong>, and <em>"No data" indicates insufficient Gmail volume, not clean reputation</em>.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (5 STEPS) */}
      <section id="section-how-it-works" style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
              How It Works — The Onboarding Process
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
              What happens after you purchase: a structured 5-step implementation workflow.
            </p>
          </div>

          <button
            onClick={toggleAllSteps}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '8px 14px',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--text-main)',
              cursor: 'pointer'
            }}
          >
            {allStepsOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            <span>{allStepsOpen ? 'Collapse All Steps' : 'Expand All Steps'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          {onboardingSteps.map((step) => {
            const isOpen = openSteps[step.step]
            return (
              <div
                key={step.step}
                style={{
                  background: 'var(--bg-secondary)',
                  border: isOpen ? '1px solid #ea580c' : '1px solid var(--border-color)',
                  borderRadius: '10px',
                  overflow: 'hidden'
                }}
              >
                <div
                  onClick={() => toggleStep(step.step)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    cursor: 'pointer',
                    background: isOpen ? 'rgba(234, 88, 12, 0.03)' : 'transparent'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      background: isOpen ? '#ea580c' : 'var(--bg-tertiary)',
                      color: isOpen ? '#ffffff' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '0.8rem'
                    }}>
                      {step.step}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                        {step.title}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                        {step.tagline}
                      </div>
                    </div>
                  </div>
                  <div>{isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</div>
                </div>

                {isOpen && (
                  <div style={{ padding: '0 18px 16px 58px', fontSize: '0.825rem' }}>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '10px' }}>
                      {step.details}
                    </p>
                    <div style={{ background: 'var(--bg-tertiary)', padding: '10px 14px', borderRadius: '6px' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '6px' }}>
                        Action Items:
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {step.actionItems.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)' }}>
                            <Check size={13} color="#ea580c" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Seed-list Maintenance Subsection */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px'
        }}>
          <RefreshCw size={20} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '4px' }}>
              Seed-list maintenance & ~10–20% monthly rotation
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
              We regularly check seed health for bounces and issues. Accounts are replaced as needed, and approximately <strong>10–20% of accounts are refreshed each month</strong>, with the list rotated and maintained to support ongoing program health.
            </p>
          </div>
        </div>
      </section>

      {/* 5. WHAT TO EXPECT & KEEP SENDING NATURAL */}
      <section id="section-expectations" style={{ marginBottom: '36px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
            What to Expect — Setting Realistic Expectations
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Warmup is a reputation-building process, not an instant inbox-placement guarantee.
          </p>
        </div>

        {/* Warning Card */}
        <div style={{
          background: 'rgba(234, 88, 12, 0.08)',
          border: '1px solid rgba(234, 88, 12, 0.3)',
          borderRadius: '10px',
          padding: '16px 20px',
          marginBottom: '16px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start'
        }}>
          <AlertTriangle size={20} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
            <strong>Important:</strong> Warmup does not guarantee instant inbox placement. Results depend on multiple factors, including sending behavior, list quality, authentication, content, and existing reputation.
          </div>
        </div>

        {/* 5 Core Expectation Bullet Points */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px', marginBottom: '16px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px 14px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
            • <strong>Controlled sending pace:</strong> Avoid sudden volume spikes.
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px 14px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
            • <strong>Mail slowly:</strong> Spread sending across daytime hours where possible.
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px 14px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
            • <strong>Clean engaged data:</strong> Seeds amplify good signals; they don't fix poor lists.
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px 14px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
            • <strong>Monitor Postmaster:</strong> Check telemetry before starting and throughout.
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px 14px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
            • <strong>48-Hour evaluation lag:</strong> Allow 48 hours for Postmaster data updates.
          </div>
        </div>

        {/* Keep the sending natural (Do / Avoid) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '10px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', fontWeight: 800, fontSize: '0.9rem', marginBottom: '10px' }}>
              <CheckCircle size={16} />
              <span>DO</span>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-main)', lineHeight: '1.5', margin: 0 }}>
              Send at a controlled pace, spread sending across the day, and use relevant, engaged subscriber data.
            </p>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '10px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontWeight: 800, fontSize: '0.9rem', marginBottom: '10px' }}>
              <AlertTriangle size={16} />
              <span>AVOID</span>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-main)', lineHeight: '1.5', margin: 0 }}>
              Avoid sudden volume spikes, blasting the full daily quota in seconds, or creating artificial-looking engagement patterns.
            </p>
          </div>
        </div>
      </section>

      {/* 6. REPUTATION BASICS & POSTMASTER */}
      <section id="section-reputation" style={{ marginBottom: '36px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
            Reputation Basics
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Core authentication and list hygiene requirements.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '10px' }}>
              Technical Requirements
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem', color: 'var(--text-main)', margin: 0 }}>
              <li>✓ Maintain strong list hygiene.</li>
              <li>✓ Keep SPF, DKIM, and DMARC configured.</li>
              <li>✓ Maintain a functional 1-click unsubscribe mechanism.</li>
              <li>✓ Suppress unsubscribed users in a timely manner.</li>
              <li>✓ Use TLS for mail in transit.</li>
              <li>✓ Monitor Google Postmaster throughout the process.</li>
            </ul>
          </div>

          <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ea580c', fontWeight: 800, fontSize: '0.9rem', marginBottom: '8px' }}>
              <Info size={16} />
              <span>No data ≠ Good reputation</span>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-main)', lineHeight: '1.5', margin: 0 }}>
              A <strong>"No data"</strong> result in Google Postmaster does not necessarily mean good reputation. It can simply mean there is not enough Gmail volume for Google to populate the dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* 7. PRICING CALCULATOR */}
      <section id="section-pricing" style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '36px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#ea580c', letterSpacing: '0.06em' }}>
              Interactive Pricing
            </div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
              Seed-Volume Pricing Calculator
            </h2>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
            Note: Standard unit pricing (Confirm currency with Sales)
          </div>
        </div>

        {/* Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.825rem', color: 'var(--text-main)', marginBottom: '8px' }}>
              Select sends per day: <span style={{ color: '#ea580c' }}>{sendsPerDay}</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {warmupPricingMatrix.sendsOptions.map((sends) => (
                <button
                  key={sends}
                  onClick={() => setSendsPerDay(sends)}
                  style={{
                    padding: '7px 4px',
                    borderRadius: '6px',
                    border: sendsPerDay === sends ? '2px solid #ea580c' : '1px solid var(--border-color)',
                    background: sendsPerDay === sends ? 'rgba(234, 88, 12, 0.1)' : 'var(--bg-tertiary)',
                    color: sendsPerDay === sends ? '#ea580c' : 'var(--text-main)',
                    fontWeight: sendsPerDay === sends ? 800 : 600,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {sends} {sends === 1 ? 'send' : 'sends'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontWeight: 700, fontSize: '0.825rem', color: 'var(--text-main)' }}>
                Select seed-list size: <span style={{ color: '#ea580c' }}>{seedListSize.toLocaleString()}</span>
              </label>
              {seedListSize === 3000 && <span style={{ fontSize: '0.7rem', color: '#059669', fontWeight: 800 }}>✓ Recommended</span>}
              {seedListSize === 5000 && <span style={{ fontSize: '0.7rem', color: '#2563eb', fontWeight: 800 }}>⚡ Fast Recovery</span>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {warmupPricingMatrix.seedSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSeedListSize(size)}
                  style={{
                    padding: '7px 4px',
                    borderRadius: '6px',
                    border: seedListSize === size ? '2px solid #ea580c' : '1px solid var(--border-color)',
                    background: seedListSize === size ? 'rgba(234, 88, 12, 0.1)' : 'var(--bg-tertiary)',
                    color: seedListSize === size ? '#ea580c' : 'var(--text-main)',
                    fontWeight: seedListSize === size ? 800 : 600,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {size.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.825rem', color: 'var(--text-main)', marginBottom: '8px' }}>
              Number of Domains: <span style={{ color: '#ea580c' }}>{domainCount}</span>
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="range"
                min="1"
                max="10"
                value={domainCount}
                onChange={(e) => setDomainCount(parseInt(e.target.value))}
                style={{ flex: 1, accentColor: '#ea580c', cursor: 'pointer' }}
              />
              <span style={{ background: 'var(--bg-tertiary)', padding: '6px 12px', borderRadius: '6px', fontWeight: 800, fontSize: '0.85rem' }}>
                {domainCount}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.08) 0%, rgba(37, 99, 235, 0.05) 100%)',
          border: '2px solid rgba(234, 88, 12, 0.3)',
          borderRadius: '10px',
          padding: '18px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '16px'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-dim)' }}>
              Selected Combination
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
              {sendsPerDay} sends × {seedListSize.toLocaleString()} seeds {domainCount > 1 ? `(${domainCount} domains)` : ''}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Support Tier Unlocked: <strong style={{ color: unlockedTier.color }}>{unlockedTier.tier}</strong>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              Monthly Price
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#ea580c', lineHeight: 1 }}>
              {totalPrice.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Pay-and-use · Stripe payment mandatory
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => setShowMatrix(!showMatrix)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-blue)',
              fontSize: '0.825rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>{showMatrix ? 'Hide Full Pricing Table' : 'View Full Pricing Table Matrix'}</span>
            {showMatrix ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {showMatrix && (
          <div style={{ marginTop: '16px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'center' }}>
              <thead>
                <tr style={{ background: 'var(--bg-tertiary)', borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '8px', textAlign: 'left', fontWeight: 800 }}>Sends</th>
                  {warmupPricingMatrix.seedSizes.map((size) => (
                    <th key={size} style={{ padding: '8px', fontWeight: 800 }}>{size.toLocaleString()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {warmupPricingMatrix.sendsOptions.map((sends) => (
                  <tr key={sends} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '8px', textAlign: 'left', fontWeight: 700, background: 'var(--bg-tertiary)' }}>{sends}</td>
                    {warmupPricingMatrix.seedSizes.map((size) => {
                      const isMatch = sendsPerDay === sends && seedListSize === size
                      return (
                        <td
                          key={size}
                          onClick={() => { setSendsPerDay(sends); setSeedListSize(size); }}
                          style={{
                            padding: '8px',
                            cursor: 'pointer',
                            background: isMatch ? 'rgba(234, 88, 12, 0.2)' : 'transparent',
                            color: isMatch ? '#ea580c' : 'var(--text-main)',
                            fontWeight: isMatch ? 800 : 500
                          }}
                        >
                          {warmupPricingMatrix.rates[sends][size].toLocaleString()}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 8. SCOPE & SUPPORT TIERS */}
      <section id="section-support-scope" style={{ marginBottom: '36px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>
            Scope & Support
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            What is included in Warmup vs. Deliverability Consulting, and support SLAs.
          </p>
        </div>

        {/* 3 Support Tier Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '18px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid #3b82f640', borderRadius: '10px', padding: '18px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#3b82f6', textTransform: 'uppercase', marginBottom: '4px' }}>
              Under $1,000 / mo
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>
              Email Support
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', margin: 0 }}>
              Email support only with standard SLA.
            </p>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid #8b5cf640', borderRadius: '10px', padding: '18px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8b5cf6', textTransform: 'uppercase', marginBottom: '4px' }}>
              $1,000+ / mo
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>
              Plus Support
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', margin: 0 }}>
              +Plus, support through the preferred client messenger (Slack, Skype, Teams, Telegram).
            </p>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid #05966940', borderRadius: '10px', padding: '18px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase', marginBottom: '4px' }}>
              $1,500+ / mo
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>
              Consultation
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', margin: 0 }}>
              One complimentary consultation call, one time, plus priority messenger support.
            </p>
          </div>
        </div>

        {/* Included vs Outside */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '14px' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '10px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontWeight: 800, fontSize: '0.9rem', marginBottom: '10px' }}>
              <CheckCircle size={16} />
              <span>Included in Warmup</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem', color: 'var(--text-main)', margin: 0 }}>
              <li>✓ Seed-list provisioning and management</li>
              <li>✓ Seed hygiene and rotation</li>
              <li>✓ Domain whitelisting</li>
              <li>✓ Warmup strategy and guidance</li>
              <li>✓ Reputation / Postmaster guidance</li>
              <li>✓ Basic ongoing support</li>
            </ul>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-dim)', fontWeight: 800, fontSize: '0.9rem', marginBottom: '10px' }}>
              <Briefcase size={16} />
              <span>Outside Standard Scope</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem', color: 'var(--text-muted)', margin: '0 0 10px 0' }}>
              <li>• Hands-on deliverability execution</li>
              <li>• Scaling & infrastructure fixes</li>
              <li>• Campaign management & list cleaning</li>
              <li>• Broader deliverability consulting</li>
            </ul>
            <button
              onClick={onNavigateDeliverability}
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                color: 'var(--accent-blue)',
                padding: '6px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Need more than warmup? Explore Deliverability Services →
            </button>
          </div>
        </div>

        {/* Billing & Stopping Terms */}
        <div style={{
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          padding: '12px 16px',
          fontSize: '0.825rem',
          color: 'var(--text-main)'
        }}>
          <strong>Billing & stopping service:</strong> Billing is pay-and-use, and Stripe payment is mandatory. If the service is stopped, the seed list must be removed from regular mailing.
        </div>
      </section>

      {/* 9. INTERNAL SALES & ONBOARDING GUIDE */}
      <section id="section-internal-guide" style={{
        background: 'var(--bg-secondary)',
        border: '1px solid rgba(37, 99, 235, 0.3)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '36px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <div style={{ background: '#2563eb', color: '#fff', padding: '6px', borderRadius: '6px' }}>
            <FileCheck size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#2563eb', letterSpacing: '0.06em' }}>
              Internal Team Reference
            </div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
              Sales & Onboarding Checklist
            </h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
          <div style={{ background: 'var(--bg-tertiary)', padding: '14px', borderRadius: '8px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 6px 0' }}>
              Lead Qualification
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              <li>✓ Align client expectations (no instant guarantees).</li>
              <li>✓ Collect 120-day Google Postmaster snapshot.</li>
              <li>✓ Confirm 3k+ seeds for stability; 5k for recovery.</li>
            </ul>
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '14px', borderRadius: '8px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 6px 0' }}>
              Setup & Whitelisting
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              <li>✓ Verify SPF, DKIM, and DMARC alignment.</li>
              <li>✓ Trigger whitelisting in internal seed engine.</li>
              <li>✓ Export tagged seed CSV for client ESP.</li>
            </ul>
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '14px', borderRadius: '8px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 6px 0' }}>
              Support SLA Setup
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              <li>✓ &lt;$1k: Standard email ticket queue.</li>
              <li>✓ $1k+: Shared Slack/Teams/Skype/Telegram channel.</li>
              <li>✓ $1.5k+: 1x complimentary consultation call.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. BOTTOM READY TO GET STARTED */}
      <section style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: '#ffffff',
        borderRadius: '14px',
        padding: '32px 24px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '6px' }}>
          Ready to build positive sending signals?
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '520px', margin: '0 auto 20px auto', lineHeight: '1.5' }}>
          Review the seed pricing calculator above to configure your daily sends and seed allocation.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={() => scrollToSection('section-pricing')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 22px',
              background: '#ea580c',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 700,
              fontSize: '0.875rem',
              cursor: 'pointer'
            }}
          >
            <Calculator size={15} />
            <span>Go to Pricing Calculator</span>
            <ArrowRight size={14} />
          </button>

          <button
            onClick={() => scrollToSection('section-how-it-works')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 18px',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '6px',
              fontWeight: 700,
              fontSize: '0.875rem',
              cursor: 'pointer'
            }}
          >
            <span>View 5-Step Process</span>
          </button>
        </div>
      </section>
    </div>
  )
}
