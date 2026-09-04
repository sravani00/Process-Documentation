import React from 'react'
import { MasterProcessFlow } from './MasterProcessFlow'
import { Share2, Briefcase, ArrowRight, CheckSquare, Search, FileText, Flame, Calculator, Sparkles } from 'lucide-react'
import { categoriesMap } from '../data/sops'

export function HomePage({ onSelectSop, onSelectDept, onOpenSearch }) {
  const getDeptCount = (deptName) => {
    const group = categoriesMap.find(c => c.department === deptName || c.title === deptName || c.name === deptName)
    if (!group || !group.departments) return 0
    return group.departments.reduce((acc, cat) => acc + (cat.sops ? cat.sops.length : 0), 0)
  }

  return (
    <div>
      {/* Hero Header */}
      <section className="hero-header" style={{ textAlign: 'center', padding: '32px 20px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', marginBottom: '28px' }}>
        <h1 className="hero-title" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
          Marketing Process Documentation
        </h1>
        <p className="hero-subtitle" style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '680px', margin: '0 auto 20px auto', lineHeight: '1.6' }}>
          Standardized operational procedures for <strong>Affiliate Marketing</strong>, <strong>Consulting Marketing</strong>, and <strong>IW Process (Warmup Services)</strong>.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
          <button className="search-trigger-btn" onClick={onOpenSearch} style={{ minWidth: '320px', padding: '10px 18px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <Search size={18} />
            <span>Search processes & SOPs...</span>
            <span className="kbd-badge">Ctrl K</span>
          </button>
        </div>
      </section>

      {/* Master Process Flow Diagram */}
      <MasterProcessFlow onSelectSop={onSelectSop} onSelectDept={onSelectDept} />

      {/* Department Cards - Core Master Modules */}
      <div className="dept-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {/* Affiliate Marketing Module Card */}
        <div 
          className="dept-overview-card" 
          onClick={() => onSelectDept('Affiliate Marketing')}
          style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '24px', cursor: 'pointer', transition: 'transform 0.2s ease, border-color 0.2s ease' }}
        >
          <div className="dept-card-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Share2 size={24} />
          </div>
          <h2 className="dept-card-title" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
            1. Affiliate Marketing
          </h2>
          <p className="dept-card-desc" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
            Promoting third-party products and services to earn revenue on qualifying conversions (CPA, CPL, CPS) across CSM, Deliverability, and Operations.
          </p>
          <div className="dept-card-footer" style={{ color: '#3b82f6', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>{getDeptCount('Affiliate Marketing')} Documented SOPs</span>
            <ArrowRight size={18} />
          </div>
        </div>

        {/* Consulting Marketing Module Card */}
        <div 
          className="dept-overview-card" 
          onClick={() => onSelectDept('Consulting')}
          style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '24px', cursor: 'pointer', transition: 'transform 0.2s ease, border-color 0.2s ease' }}
        >
          <div className="dept-card-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Briefcase size={24} />
          </div>
          <h2 className="dept-card-title" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
            2. Consulting Marketing
          </h2>
          <p className="dept-card-desc" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
            Promoting professional expertise and advisory solutions to generate qualified B2B leads, consultation bookings, and discovery calls.
          </p>
          <div className="dept-card-footer" style={{ color: '#10b981', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>{getDeptCount('Consulting Marketing')} Documented SOPs</span>
            <ArrowRight size={18} />
          </div>
        </div>

        {/* IW Process - Warmup Services Module Card */}
        <div 
          className="dept-overview-card" 
          onClick={() => onSelectDept('Warmup Services')}
          style={{
            background: 'linear-gradient(135deg, var(--bg-secondary) 0%, rgba(234, 88, 12, 0.04) 100%)',
            border: '2px solid rgba(234, 88, 12, 0.4)',
            borderRadius: '12px',
            padding: '24px',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, border-color 0.2s ease',
            position: 'relative'
          }}
        >
          <div style={{ position: 'absolute', top: '16px', right: '16px', background: '#ea580c', color: '#fff', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '10px' }}>
            NEW PLAYBOOK
          </div>
          <div className="dept-card-icon" style={{ background: 'rgba(234, 88, 12, 0.15)', color: '#ea580c', width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Flame size={24} />
          </div>
          <h2 className="dept-card-title" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
            3. IW Process (Warmup Services)
          </h2>
          <p className="dept-card-desc" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
            Human-based seed accounts, natural engagement, and reputation guidance to establish and strengthen positive inbox signals.
          </p>
          <div className="dept-card-footer" style={{ color: '#ea580c', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Interactive Calculator & Flow</span>
            <ArrowRight size={18} />
          </div>
        </div>
      </div>

      {/* Primary Operational Shortcuts */}
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '24px', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckSquare size={18} style={{ color: 'var(--accent-blue)' }} />
          Primary Operational SOP Shortcuts
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
          <div className="sidebar-item" onClick={() => onSelectSop('aff-csm-onboarding')} style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={16} color="#3b82f6" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Affiliate Partner Onboarding</span>
          </div>

          <div className="sidebar-item" onClick={() => onSelectSop('con-csm-onboarding')} style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={16} color="#10b981" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Consulting Client Onboarding</span>
          </div>

          <div className="sidebar-item" onClick={() => onSelectDept('Warmup Services')} style={{ padding: '12px', background: 'rgba(234, 88, 12, 0.08)', border: '1px solid rgba(234, 88, 12, 0.2)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Flame size={16} color="#ea580c" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ea580c' }}>Warmup Services Master Playbook</span>
          </div>

          <div className="sidebar-item" onClick={() => onSelectDept('Warmup Services')} style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calculator size={16} color="#f97316" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Seed Volume & Pricing Calculator</span>
          </div>
        </div>
      </div>
    </div>
  )
}
