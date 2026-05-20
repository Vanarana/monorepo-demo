import { useEffect, useRef, useState } from 'react'

/**
 * useTypewriter — 简单打字机 hook
 * 当 text 变化时，从空字符串逐字累加到完整文本。
 */
export function useTypewriter(text: string, speed = 30): { display: string; done: boolean } {
  const [display, setDisplay] = useState('')
  const [done, setDone] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    setDisplay('')
    setDone(false)
    if (!text) {
      setDone(true)
      return
    }
    let i = 0
    const tick = () => {
      i += 1
      setDisplay(text.slice(0, i))
      if (i >= text.length) {
        setDone(true)
        if (timerRef.current) window.clearInterval(timerRef.current)
        return
      }
    }
    timerRef.current = window.setInterval(tick, speed)
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [text, speed])

  return { display, done }
}
