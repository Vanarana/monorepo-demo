import { useEffect, useState } from 'react'

/**
 * 打字机效果 hook：按字符逐步输出 lines 数组。
 * 完成一行后停顿 pauseMs，再继续下一行。
 */
export function useTypewriter(lines: string[], speedMs = 28, pauseMs = 400): {
  output: string[]
  done: boolean
} {
  const [output, setOutput] = useState<string[]>([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    setOutput([])
    setDone(false)
    if (!lines.length) {
      setDone(true)
      return
    }
    let cancelled = false
    let lineIdx = 0
    let charIdx = 0
    const buf: string[] = ['']

    const tick = () => {
      if (cancelled) return
      const current = lines[lineIdx]
      if (charIdx < current.length) {
        buf[lineIdx] = current.slice(0, charIdx + 1)
        setOutput([...buf])
        charIdx++
        setTimeout(tick, speedMs)
      } else {
        if (lineIdx < lines.length - 1) {
          lineIdx++
          charIdx = 0
          buf.push('')
          setTimeout(tick, pauseMs)
        } else {
          setDone(true)
        }
      }
    }
    const t = setTimeout(tick, pauseMs)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [lines.join('|'), speedMs, pauseMs])

  return { output, done }
}
