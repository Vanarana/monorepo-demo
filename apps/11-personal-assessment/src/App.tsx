import { useState } from 'react'
import { Breadcrumb } from 'antd'
import AppLayout from '@/app/layout'
import HomePage from '@/app/page'
import DetailPage from '@/app/detail/page'
import type { Employee } from '@/mock/employees'

type View = { name: 'home' } | { name: 'detail'; emp: Employee }

export default function App() {
  const [view, setView] = useState<View>({ name: 'home' })

  const breadcrumb = (
    <Breadcrumb
      style={{ marginBottom: 16 }}
      items={
        view.name === 'home'
          ? [{ title: '人力资源部' }, { title: '个人考核' }]
          : [
              { title: <a onClick={() => setView({ name: 'home' })}>个人考核</a> },
              { title: view.emp.name }
            ]
      }
    />
  )

  return (
    <AppLayout breadcrumb={breadcrumb}>
      {view.name === 'home' ? (
        <HomePage onView={(emp) => setView({ name: 'detail', emp })} />
      ) : (
        <DetailPage employee={view.emp} onBack={() => setView({ name: 'home' })} />
      )}
    </AppLayout>
  )
}
