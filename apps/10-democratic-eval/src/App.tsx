import { useState } from 'react'
import AppLayout, { type ViewKey } from '@/app/layout'
import OverviewPage from '@/app/page'
import DetailPage from '@/app/detail/page'

export default function App() {
  const [view, setView] = useState<ViewKey>('overview')
  return (
    <AppLayout current={view} onChange={setView}>
      {view === 'overview' ? <OverviewPage /> : <DetailPage />}
    </AppLayout>
  )
}
