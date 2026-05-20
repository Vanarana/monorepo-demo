export interface BudgetItem {
  key: string
  dept: string
  category: string
  planned: number
  actual: number
  variance: number
  variancePct: number
  status: '正常' | '预警' | '超支'
}

const raw: Omit<BudgetItem, 'variance' | 'variancePct' | 'status'>[] = [
  { key: 'B001', dept: '研发部', category: '人力成本', planned: 1200000, actual: 1185000 },
  { key: 'B002', dept: '研发部', category: '设备采购', planned: 480000, actual: 612000 },
  { key: 'B003', dept: '市场部', category: '品牌推广', planned: 800000, actual: 956000 },
  { key: 'B004', dept: '市场部', category: '渠道费用', planned: 350000, actual: 318000 },
  { key: 'B005', dept: '销售部', category: '差旅费用', planned: 220000, actual: 268000 },
  { key: 'B006', dept: '销售部', category: '业务招待', planned: 150000, actual: 142000 },
  { key: 'B007', dept: '财务部', category: '审计咨询', planned: 90000, actual: 88000 },
  { key: 'B008', dept: '行政部', category: '办公用品', planned: 60000, actual: 71000 },
  { key: 'B009', dept: '人力资源部', category: '招聘培训', planned: 180000, actual: 165000 },
  { key: 'B010', dept: '供应链部', category: '物流仓储', planned: 520000, actual: 598000 },
  { key: 'B011', dept: '客服部', category: '系统订阅', planned: 75000, actual: 73000 },
  { key: 'B012', dept: '法务部', category: '合规费用', planned: 110000, actual: 104000 }
]

export const budgets: BudgetItem[] = raw.map(r => {
  const variance = r.actual - r.planned
  const variancePct = +((variance / r.planned) * 100).toFixed(2)
  let status: BudgetItem['status'] = '正常'
  if (variancePct >= 15) status = '超支'
  else if (variancePct >= 5) status = '预警'
  return { ...r, variance, variancePct, status }
})

export const summary = {
  totalPlanned: budgets.reduce((s, b) => s + b.planned, 0),
  totalActual: budgets.reduce((s, b) => s + b.actual, 0),
  get executionRate() {
    return +((this.totalActual / this.totalPlanned) * 100).toFixed(2)
  },
  get alertCount() {
    return budgets.filter(b => b.status !== '正常').length
  }
}
