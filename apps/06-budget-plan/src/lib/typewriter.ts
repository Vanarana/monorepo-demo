import { useEffect, useState } from 'react'

export function useTypewriter(text: string, speed = 28, enabled = true) {
  const [out, setOut] = useState('')
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!enabled) {
      setOut(text)
      setDone(true)
      return
    }
    setOut('')
    setDone(false)
    let i = 0
    const id = window.setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i >= text.length) {
        window.clearInterval(id)
        setDone(true)
      }
    }, speed)
    return () => window.clearInterval(id)
  }, [text, speed, enabled])
  return { text: out, done }
}
