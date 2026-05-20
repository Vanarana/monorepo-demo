export type Dimension = '业绩' | '能力' | '态度' | '协作' | '创新'

export interface DimensionScore {
  dimension: Dimension
  score: number
}

export interface HistoryRecord {
  year: number
  score: number
  highlight: string
}

const seed = (id: string) => id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)

export function getDimensionScores(employeeId: string, total: number): DimensionScore[] {
  const s = seed(employeeId)
  const dims: Dimension[] = ['业绩', '能力', '态度', '协作', '创新']
  return dims.map((d, i) => {
    const offset = ((s + i * 13) % 17) - 8
    const v = Math.max(50, Math.min(99, Math.round(total + offset)))
    return { dimension: d, score: v }
  })
}

export function getHistory(employeeId: string, currentScore: number): HistoryRecord[] {
  const s = seed(employeeId)
  const thisYear = 2025
  const highlights = [
    '主导核心项目交付，按时率 100%',
    '获季度之星 2 次，跨部门协作评价优',
    '年终述职评定为关键人才储备'
  ]
  return [0, 1, 2].map((i) => ({
    year: thisYear - i,
    score: Math.max(60, Math.min(98, Math.round(currentScore - i * 1.5 + ((s + i) % 5) - 2))),
    highlight: highlights[i]
  }))
}
