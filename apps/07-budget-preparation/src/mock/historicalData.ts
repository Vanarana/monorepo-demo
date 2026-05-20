export interface HistoricalRecord {
  department: string
  category: string
  lastYearActual: number
}

// 历史实际支出数据 (单位: 万元)
export const historicalData: HistoricalRecord[] = [
  { department: '财务管理部', category: '人员薪酬', lastYearActual: 580 },
  { department: '财务管理部', category: '办公费用', lastYearActual: 42 },
  { department: '财务管理部', category: '差旅交通', lastYearActual: 28 },
  { department: '财务管理部', category: '业务招待', lastYearActual: 15 },
  { department: '财务管理部', category: '培训费用', lastYearActual: 22 },
  { department: '财务管理部', category: '咨询服务', lastYearActual: 65 },
  { department: '信息技术部', category: '设备采购', lastYearActual: 320 },
  { department: '信息技术部', category: '系统维护', lastYearActual: 180 }
]

export function findHistorical(department: string, category: string): number {
  const found = historicalData.find(
    (h) => h.department === department && h.category === category
  )
  return found?.lastYearActual ?? Math.round(20 + Math.random() * 80)
}
