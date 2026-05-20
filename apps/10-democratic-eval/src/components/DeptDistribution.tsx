import { Card, Progress, Typography } from 'antd'
import { DEPT_EVALS } from '@/mock/evaluations'

const { Text } = Typography

export default function DeptDistribution() {
  const sorted = [...DEPT_EVALS].sort((a, b) => b.avgScore - a.avgScore)
  const max = Math.max(...sorted.map((d) => d.avgScore))
  return (
    <Card title="部门维度平均得分分布" size="small">
      {sorted.map((d) => {
        const pct = Math.round((d.avgScore / max) * 100)
        return (
          <div key={d.dept} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text>{d.dept}</Text>
              <Text type="secondary">
                {d.avgScore.toFixed(1)} 分 · 有效问卷 {d.validForms}/{d.headcount}
              </Text>
            </div>
            <Progress percent={pct} showInfo={false} strokeColor="#1677ff" />
          </div>
        )
      })}
    </Card>
  )
}
