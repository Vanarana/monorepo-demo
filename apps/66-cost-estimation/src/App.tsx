import { useState } from 'react'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import AppLayout from '@/app/layout'
import WorkbenchPage, { EstimateSnapshot } from '@/app/page'
import HistoryPage from '@/app/history/page'

type View = 'workbench' | 'history'

export default function App() {
  const [view, setView] = useState<View>('workbench')
  const [snapshot, setSnapshot] = useState<EstimateSnapshot | null>(null)

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{ token: { colorPrimary: '#1677ff', borderRadius: 6 } }}
    >
      <style>{`
        @keyframes blink { 0%,50% { opacity: 1 } 51%,100% { opacity: 0 } }
      `}</style>
      <AppLayout view={view} onChange={setView}>
        {view === 'workbench' && <WorkbenchPage onSnapshot={setSnapshot} />}
        {view === 'history' && <HistoryPage snapshot={snapshot} />}
      </AppLayout>
    </ConfigProvider>
  )
}
