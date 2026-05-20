import BudgetForm, { type BudgetRow } from '@/components/BudgetForm'
import { Alert } from 'antd'

interface Props {
  onSubmit: (rows: BudgetRow[]) => void
}

export default function HomePage({ onSubmit }: Props) {
  return (
    <div>
      <Alert
        type="info"
        showIcon
        message="AI 辅助预算编制"
        description="点击右上角「AI 一键推荐」可自动从历史数据生成预算建议，减少手工录入。系统会基于近三年实际支出、同比增长、战略导向智能填表。"
        style={{ marginBottom: 16 }}
      />
      <BudgetForm onSubmit={onSubmit} />
    </div>
  )
}
