import React, { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Breadcrumbs } from './components/Breadcrumbs'
import { SOPDetail } from './components/SOPDetail'
import { HomePage } from './components/HomePage'
import { WarmupServicesModule } from './components/WarmupServicesModule'
import { SearchModal } from './components/SearchModal'
import { getSopById } from './data/sops'

export default function App() {
  const [currentDept, setCurrentDept] = useState('Home')
  const [activeSopId, setActiveSopId] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleSelectDept = (deptName) => {
    setCurrentDept(deptName)
    if (deptName === 'Home') {
      setActiveSopId(null)
    } else if (deptName === 'Affiliate Marketing') {
      setActiveSopId('aff-csm-onboarding')
    } else if (deptName === 'Consulting' || deptName === 'Consulting Marketing') {
      setActiveSopId('con-csm-onboarding')
    } else if (deptName === 'Warmup Services' || deptName === 'IW Process') {
      setActiveSopId(null) // Show full WarmupServicesModule
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectSop = (sopId) => {
    if (!sopId) {
      setSearchOpen(true)
      return
    }
    const sop = getSopById(sopId)
    if (sop) {
      if (sop.id && sop.id.startsWith('warmup')) {
        setCurrentDept('Warmup Services')
        setActiveSopId(null) // Open the full interactive Warmup Module
      } else {
        setActiveSopId(sop.id)
        setCurrentDept(sop.module || sop.department)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleGoHome = () => {
    setCurrentDept('Home')
    setActiveSopId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isWarmupModule = currentDept === 'Warmup Services' || currentDept === 'IW Process'
  const activeSop = activeSopId ? getSopById(activeSopId) : null

  return (
    <div className="app-container">
      <Header
        currentDept={currentDept}
        onSelectDept={handleSelectDept}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
        onGoHome={handleGoHome}
      />

      <div className="main-layout">
        <Sidebar
          currentDept={currentDept}
          activeSopId={activeSopId}
          onSelectSop={handleSelectSop}
          onSelectDept={handleSelectDept}
        />

        <main className="content-area">
          {isWarmupModule ? (
            <WarmupServicesModule
              onSelectSop={handleSelectSop}
              onNavigateDeliverability={() => handleSelectDept('Consulting')}
            />
          ) : activeSop ? (
            <>
              <Breadcrumbs
                sop={activeSop}
                onGoHome={handleGoHome}
                onSelectDept={handleSelectDept}
              />
              <SOPDetail sop={activeSop} onSelectSop={handleSelectSop} />
            </>
          ) : (
            <HomePage
              onSelectSop={handleSelectSop}
              onSelectDept={handleSelectDept}
              onOpenSearch={() => setSearchOpen(true)}
            />
          )}
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSop={handleSelectSop}
      />
    </div>
  )
}
