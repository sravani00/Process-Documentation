import React, { useState, useEffect, useRef } from 'react'
import { Search, X, FileCode, ArrowRight } from 'lucide-react'
import { allSops } from '../data/sops'

export function SearchModal({ isOpen, onClose, onSelectSop }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
    } else {
      setQuery('')
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isOpen) onClose()
        else onSelectSop(null) // trigger search open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const filtered = query.trim() === ''
    ? allSops.slice(0, 8)
    : allSops.filter(sop => {
        const q = query.toLowerCase()
        return (
          sop.title.toLowerCase().includes(q) ||
          sop.department.toLowerCase().includes(q) ||
          sop.category.toLowerCase().includes(q) ||
          sop.purpose.toLowerCase().includes(q) ||
          (sop.checklist && sop.checklist.some(c => c.toLowerCase().includes(q))) ||
          (sop.espItems && sop.espItems.some(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)))
        )
      })

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-modal-header">
          <Search size={20} style={{ color: 'var(--text-dim)' }} />
          <input
            ref={inputRef}
            type="text"
            className="search-modal-input"
            placeholder="Search processes, SOPs, ESPs, keywords (e.g. DKIM, Ongage)..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button
            style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="search-results-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '24px', textStyle: 'center', color: 'var(--text-muted)' }}>
              No process documentation found matching "{query}".
            </div>
          ) : (
            filtered.map(sop => (
              <div
                key={sop.id}
                className="search-result-item"
                onClick={() => {
                  onSelectSop(sop.id)
                  onClose()
                }}
              >
                <div>
                  <div className="search-result-title">{sop.title}</div>
                  <div className="search-result-path">
                    {sop.department} → {sop.category}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-blue)', fontSize: '0.8rem' }}>
                  <span>View SOP</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
