import { useState } from 'react'
import { ConfigProvider, App as AntApp } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import AppLayout, { type ViewKey } from '@/app/layout'
import HomePage from '@/app/page'
import ReviewPage from '@/app/review/page'
import type { BudgetRow } from '@/components/BudgetForm'

export default function App() {
  const [view, setView] = useState<ViewKey>('home')
  const [rows, setRows] = useState<BudgetRow[]>([])

  const handleSubmit = (r: BudgetRow[]) => {
    setRows(r)
    setView('review')
  }

  return (
    <ConfigProvider locale={zhCN} theme={{ token: { colorPrimary: '#1677ff', borderRadius: 6 } }}>
      <AntApp>
        <AppLayout view={view} onNavigate={setView}>
          {view === 'home' && <HomePage onSubmit={handleSubmit} />}
          {view === 'review' && <ReviewPage rows={rows} onBack={() => setView('home')} />}
        </AppLayout>
      </AntApp>
    </ConfigProvider>
  )
}
