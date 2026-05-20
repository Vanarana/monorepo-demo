import { Card, Progress, Space, Typography } from 'antd'
import type { TalentSlice } from '@/mock/talents'

const { Text } = Typography

interface Props {
  title: string
  data: TalentSlice[]
  extra?: React.ReactNode
}

export default function TalentStructure({ title, data, extra }: Props) {
  return (
    <Card title={title} extra={extra} size="small" style={{ height: '100%' }}>
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {data.map((d) => (
          <div key={d.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text>{d.label}</Text>
              <Text type="secondary">{d.value}%</Text>
            </div>
            <Progress percent={d.value} strokeColor={d.color} showInfo={false} size="small" />
          </div>
        ))}
      </Space>
    </Card>
  )
}
