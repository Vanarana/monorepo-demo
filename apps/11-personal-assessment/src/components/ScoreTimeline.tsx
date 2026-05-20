import { Timeline, Tag, Typography } from 'antd'
import type { HistoryRecord } from '@/mock/scores'

const { Text } = Typography

interface Props {
  records: HistoryRecord[]
}

const colorOf = (v: number) => (v >= 90 ? 'green' : v >= 75 ? 'blue' : 'orange')

export default function ScoreTimeline({ records }: Props) {
  return (
    <Timeline
      mode="left"
      items={records.map((r) => ({
        color: colorOf(r.score),
        label: <Text strong>{r.year} 年度</Text>,
        children: (
          <div>
            <div style={{ marginBottom: 4 }}>
              综合得分：<Text strong>{r.score}</Text> <Tag color={colorOf(r.score)}>{r.score >= 90 ? '优秀' : r.score >= 75 ? '良好' : '待改进'}</Tag>
            </div>
            <Text type="secondary">{r.highlight}</Text>
          </div>
        )
      }))}
    />
  )
}
