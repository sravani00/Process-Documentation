import { FileText, Search, Moon, Sun, Layers, Flame } from 'lucide-react'

export function Header({ currentDept, onSelectDept, onOpenSearch, theme, onToggleTheme, onGoHome }) {
  const depts = [
    { id: 'Home', label: 'Home' },
    { id: 'Affiliate Marketing', label: 'Affiliate Marketing' },
    { id: 'Consulting', label: 'Consulting' },
    { id: 'Warmup Services', label: 'IW Process (Warmup)', icon: Flame }
  ]

  return (
    <header className="header-bar">
      <div className="logo-section" onClick={onGoHome}>
        <div className="logo-badge">
          <FileText size={20} />
        </div>
        <div>
          <span>Process Documentation</span>
        </div>
      </div>

      <nav className="dept-tabs">
        {depts.map((d) => (
          <button
            key={d.id}
            className={`dept-tab-btn ${currentDept === d.id ? 'active' : ''}`}
            onClick={() => onSelectDept(d.id)}
          >
            <Layers size={14} />
            {d.label}
          </button>
        ))}
      </nav>

      <div className="header-right">
        <button className="search-trigger-btn" onClick={onOpenSearch}>
          <Search size={16} />
          <span>Search processes & SOPs...</span>
          <span className="kbd-badge">Ctrl K</span>
        </button>

        <button className="theme-toggle-btn" onClick={onToggleTheme} title="Toggle Dark/Light Mode">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  )
}
