import DraftPreview from '@/components/DraftPreview'
import { Empty, Button } from 'antd'
import type { BudgetRow } from '@/components/BudgetForm'

interface Props {
  rows: BudgetRow[]
  onBack: () => void
}

export default function ReviewPage({ rows, onBack }: Props) {
  if (!rows.length) {
    return (
      <Empty description="暂无草案，请先到「编制工作台」生成预算草案">
        <Button type="primary" onClick={onBack}>前往编制</Button>
      </Empty>
    )
  }
  return <DraftPreview rows={rows} onBack={onBack} />
}
