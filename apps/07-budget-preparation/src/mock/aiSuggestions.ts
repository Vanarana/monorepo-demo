import { findHistorical } from './historicalData'

export interface SuggestedRow {
  department: string
  category: string
  lastYearActual: number
  thisYearBudget: number
  yoy: number
  remark: string
}

const remarkBank: Record<string, string> = {
  人员薪酬: '考虑年度调薪3%，编制基本持平',
  办公费用: '推行无纸化办公，压减5%',
  差旅交通: '出差频率上升，预计增加10%',
  业务招待: '严格执行招待标准，控制在去年水平',
  培训费用: '加大数字化能力培训投入',
  设备采购: '硬件升级周期，预算上浮15%',
  系统维护: '新系统上线后维护成本增加',
  市场推广: '聚焦核心客户，精准投放',
  咨询服务: '引入外部专业服务，预算+20%',
  其他费用: '保守估算，按需调整'
}

export function generateAISuggestions(currentRows: { department?: string; category?: string }[]): SuggestedRow[] {
  return currentRows.map((row) => {
    const department = row.department ?? '财务管理部'
    const category = row.category ?? '办公费用'
    const lastYearActual = findHistorical(department, category)
    // AI 推荐: 基于历史 + 增长率 (-5% ~ +20%)
    const growth = -0.05 + Math.random() * 0.25
    const thisYearBudget = Math.round(lastYearActual * (1 + growth))
    const yoy = Number((((thisYearBudget - lastYearActual) / lastYearActual) * 100).toFixed(2))
    return {
      department,
      category,
      lastYearActual,
      thisYearBudget,
      yoy,
      remark: remarkBank[category] ?? '基于历史数据合理推算'
    }
  })
}

export const aiRationale = `根据财务管理部近三年实际支出数据，结合公司"提质增效、稳中求进"的总体方针，本预算草案采用 AI 辅助编制：

1. 人员薪酬：参考集团 3% 调薪指引，并考虑核心岗位人才保留预算；
2. 办公及差旅类：执行降本增效，整体压减 5%–8%，差旅根据业务节奏小幅上调；
3. 咨询及培训：响应数字化转型战略，加大外部专业服务与员工能力建设投入；
4. 风险准备：保留约 8% 弹性空间，应对市场不确定性。

整体预算与上年实际相比保持温和增长，结构上向战略重点领域倾斜，符合年度经营目标要求。`
