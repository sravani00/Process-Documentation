import React from 'react'
import { MasterProcessFlow } from './MasterProcessFlow'
import { Share2, Briefcase, ArrowRight, CheckSquare, Search, FileText, Flame, Calculator, Sparkles, Layers } from 'lucide-react'

export function HomePage({ onSelectSop, onSelectDept, onOpenSearch }) {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '80px', paddingTop: '10px' }}>
      
      {/* 1. Hero Header */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(5, 150, 105, 0.05) 100%)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        padding: '36px 32px',
        textAlign: 'center',
        marginBottom: '32px'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(37, 99, 235, 0.1)',
          color: '#2563eb',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '0.78rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: '14px'
        }}>
          <Layers size={14} />
          OPERATIONAL PROCESS PORTAL
        </div>

        <h1 style={{
          fontSize: '2.4rem',
          fontWeight: 900,
          color: 'var(--text-main)',
          marginBottom: '10px',
          letterSpacing: '-0.02em'
        }}>
          Marketing Process Documentation
        </h1>

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '1rem',
          maxWidth: '680px',
          margin: '0 auto 24px auto',
          lineHeight: '1.6'
        }}>
          Standardized single-page playbooks and operational procedures for <strong>Affiliate Marketing</strong>, <strong>Consulting Marketing</strong>, and <strong>IW Process (Warmup Services)</strong>.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            className="search-trigger-btn"
            onClick={onOpenSearch}
            style={{
              minWidth: '340px',
              padding: '12px 20px',
              fontSize: '0.95rem',
              cursor: 'pointer',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}
          >
            <Search size={18} />
            <span>Search playbooks, Q&As, and SOPs...</span>
            <span className="kbd-badge">Ctrl K</span>
          </button>
        </div>
      </section>

      {/* 2. Department Cards - 3 Core Master Modules */}
      <section style={{ marginBottom: '32px' }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2563eb' }}>
            CORE SERVICE LINES
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
            Master Operational Playbooks
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {/* Affiliate Marketing Module Card */}
          <div
            onClick={() => onSelectDept('Affiliate Marketing')}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '28px 24px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease'
            }}
          >
            <div>
              <div style={{ background: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', width: '46px', height: '46px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Share2 size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
                1. Affiliate Marketing
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Promoting verified third-party offers to earn revenue on qualifying conversions (CPA, CPL, CPS) with strict deliverability compliance.
              </p>
            </div>
            <div style={{ color: '#2563eb', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
              <span>Single-Page Playbook & Q&A</span>
              <ArrowRight size={18} />
            </div>
          </div>

          {/* Consulting Marketing Module Card */}
          <div
            onClick={() => onSelectDept('Consulting')}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '28px 24px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease'
            }}
          >
            <div>
              <div style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669', width: '46px', height: '46px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Briefcase size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
                2. Consulting Marketing
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Promoting professional expertise and advisory solutions to generate booked discovery calls, consultation appointments, and pipeline ROI.
              </p>
            </div>
            <div style={{ color: '#059669', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
              <span>Single-Page Playbook & Q&A</span>
              <ArrowRight size={18} />
            </div>
          </div>

          {/* IW Process - Warmup Services Module Card */}
          <div
            onClick={() => onSelectDept('Warmup Services')}
            style={{
              background: 'linear-gradient(135deg, var(--bg-secondary) 0%, rgba(234, 88, 12, 0.04) 100%)',
              border: '1px solid rgba(234, 88, 12, 0.4)',
              borderRadius: '16px',
              padding: '28px 24px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease',
              position: 'relative'
            }}
          >
            <div>
              <div style={{ background: 'rgba(234, 88, 12, 0.12)', color: '#ea580c', width: '46px', height: '46px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Flame size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
                3. IW Process (Warmup)
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Human-based seed accounts, natural engagement, reputation guidance, and interactive volume pricing calculator.
              </p>
            </div>
            <div style={{ color: '#ea580c', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
              <span>Interactive Pricing & Workflow</span>
              <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Master Process Flow Diagram */}
      <MasterProcessFlow onSelectSop={onSelectSop} onSelectDept={onSelectDept} />

    </div>
  )
}
