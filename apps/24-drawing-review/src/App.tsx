import { useState } from 'react'
import AppLayout from '@/app/layout'
import HomePage from '@/app/page'
import ReviewPage from '@/app/review/page'

type View = { name: 'home' } | { name: 'review'; drawingId: string }

export default function App() {
  const [view, setView] = useState<View>({ name: 'home' })

  return (
    <AppLayout>
      {view.name === 'home' && (
        <HomePage onOpen={(id) => setView({ name: 'review', drawingId: id })} />
      )}
      {view.name === 'review' && (
        <ReviewPage
          drawingId={view.drawingId}
          onBack={() => setView({ name: 'home' })}
        />
      )}
    </AppLayout>
  )
}
