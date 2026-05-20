import { useState } from 'react'
import AppLayout, { type RouteKey } from '@/app/layout'
import WorkbenchPage from '@/app/page'
import HistoryPage from '@/app/history/page'

export default function App() {
  const [route, setRoute] = useState<RouteKey>('workbench')
  return (
    <AppLayout current={route} onNavigate={setRoute}>
      {route === 'workbench' ? <WorkbenchPage /> : <HistoryPage />}
    </AppLayout>
  )
}
