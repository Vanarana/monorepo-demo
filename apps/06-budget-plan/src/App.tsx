import { useState } from 'react'
import AppLayout, { type ViewKey } from '@/app/layout'
import HomePage from '@/app/page'
import AnalysisPage from '@/app/analysis/page'

export default function App() {
  const [view, setView] = useState<ViewKey>('home')
  return (
    <AppLayout current={view} onNavigate={setView}>
      {view === 'home' ? <HomePage onNavigate={setView} /> : <AnalysisPage onNavigate={setView} />}
    </AppLayout>
  )
}
