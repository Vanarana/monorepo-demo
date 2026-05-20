import { useEffect, useState } from 'react'

export function useTypewriter(text: string, speed = 24): { text: string; done: boolean } {
  const [out, setOut] = useState('')
  const [done, setDone] = useState(false)
  useEffect(() => {
    setOut('')
    setDone(false)
    if (!text) {
      setDone(true)
      return
    }
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) {
        window.clearInterval(timer)
        setDone(true)
      }
    }, speed)
    return () => window.clearInterval(timer)
  }, [text, speed])
  return { text: out, done }
}
