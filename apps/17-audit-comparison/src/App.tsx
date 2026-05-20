import { useState } from 'react'
import AppLayout from '@/app/layout'
import TaskListPage from '@/app/page'
import DetailPage from '@/app/detail/page'

type View = { name: 'list' } | { name: 'detail'; taskId: string }

export default function App() {
  const [view, setView] = useState<View>({ name: 'list' })

  return (
    <AppLayout>
      {view.name === 'list' ? (
        <TaskListPage onView={(id) => setView({ name: 'detail', taskId: id })} />
      ) : (
        <DetailPage taskId={view.taskId} onBack={() => setView({ name: 'list' })} />
      )}
    </AppLayout>
  )
}
