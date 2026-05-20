import { useEffect, useRef, useState } from 'react'

export interface TypewriterOptions {
  text: string
  speed?: number // chars per tick
  intervalMs?: number
  enabled?: boolean
}

export function useTypewriter({ text, speed = 2, intervalMs = 24, enabled = true }: TypewriterOptions) {
  const [output, setOutput] = useState('')
  const [done, setDone] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    setOutput('')
    setDone(false)
    if (!enabled || !text) return
    let i = 0
    const tick = () => {
      i = Math.min(text.length, i + speed)
      setOutput(text.slice(0, i))
      if (i >= text.length) {
        setDone(true)
        if (timerRef.current !== null) window.clearInterval(timerRef.current)
      }
    }
    timerRef.current = window.setInterval(tick, intervalMs)
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
    }
  }, [text, speed, intervalMs, enabled])

  return { output, done }
}
