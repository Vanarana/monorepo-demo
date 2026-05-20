import { useEffect, useState } from 'react'

export function useTypewriter(text: string, speed = 28, enabled = true): string {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!enabled) {
      setOut(text)
      return
    }
    setOut('')
    if (!text) return
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) window.clearInterval(timer)
    }, speed)
    return () => window.clearInterval(timer)
  }, [text, speed, enabled])
  return out
}
