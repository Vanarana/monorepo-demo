import { useState } from 'react'
import AppLayout, { type ViewKey } from '@/app/layout'
import HomePage from '@/app/page'
import CurriculumPage from '@/app/curriculum/page'

export default function App() {
  const [view, setView] = useState<ViewKey>('home')
  return (
    <AppLayout current={view} onChange={setView}>
      {view === 'home' ? <HomePage /> : <CurriculumPage />}
    </AppLayout>
  )
}
