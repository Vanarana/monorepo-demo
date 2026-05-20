import { Card, Tag, Progress, Space, Typography } from 'antd'
import { ThunderboltOutlined } from '@ant-design/icons'
import type { ExtractedClause } from '@/mock/contracts'

const { Text } = Typography

interface Props {
  clauses: ExtractedClause[]
  loading?: boolean
}

function confColor(c: number) {
  if (c >= 0.95) return '#52c41a'
  if (c >= 0.9) return '#1677ff'
  return '#faad14'
}

export default function AIExtractCard({ clauses, loading }: Props) {
  return (
    <Card
      title={
        <Space>
          <ThunderboltOutlined style={{ color: '#722ed1' }} />
          <span>AI 关键条款提取</span>
          <Tag color="purple">大模型抽取</Tag>
        </Space>
      }
      loading={loading}
      size="small"
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {clauses.map((c) => (
          <div
            key={c.label}
            style={{
              border: '1px solid #f0f0f0',
              borderRadius: 6,
              padding: '8px 12px',
              minWidth: 200,
              flex: '1 1 220px',
              background: '#fafafa',
            }}
          >
            <div style={{ marginBottom: 4 }}>
              <Tag color="geekblue">{c.label}</Tag>
            </div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              <Text strong>{c.value}</Text>
            </div>
            <Progress
              percent={Math.round(c.confidence * 100)}
              size="small"
              strokeColor={confColor(c.confidence)}
              format={(p) => `置信 ${p}%`}
            />
          </div>
        ))}
      </div>
    </Card>
  )
}
