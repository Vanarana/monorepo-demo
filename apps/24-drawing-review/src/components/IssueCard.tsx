import { Card, Tag, Typography, Space, Button, Divider } from 'antd'
import { RobotOutlined, EnvironmentOutlined, BulbOutlined, CheckOutlined } from '@ant-design/icons'
import type { Issue } from '@/mock/issues'
import { severityColor, severityLabel } from '@/mock/issues'
import { useTypewriter } from '@/lib/typewriter'

const { Text, Paragraph } = Typography

interface Props {
  issue: Issue
  index: number
  active: boolean
  onClick: () => void
  animate: boolean
}

export default function IssueCard({ issue, index, active, onClick, animate }: Props) {
  const description = useTypewriter(issue.description, 22, animate && active)
  const color = severityColor(issue.severity)

  return (
    <Card
      size="small"
      onClick={onClick}
      hoverable
      style={{
        marginBottom: 12,
        borderLeft: `4px solid ${color}`,
        background: active ? '#fffbe6' : '#fff',
        boxShadow: active ? '0 2px 8px rgba(0,0,0,0.08)' : undefined,
      }}
    >
      <Space direction="vertical" size={4} style={{ width: '100%' }}>
        <Space size={6} wrap>
          <Text strong>#{index + 1}</Text>
          <Tag color={color}>{severityLabel(issue.severity)}</Tag>
          <Tag>{issue.category}</Tag>
        </Space>
        <Space size={4} style={{ fontSize: 12, color: '#8c8c8c' }}>
          <EnvironmentOutlined />
          <Text type="secondary" style={{ fontSize: 12 }}>
            图层 {issue.layer} · 坐标 ({issue.x}, {issue.y})
          </Text>
        </Space>
        <Space size={4} style={{ fontSize: 12, color: '#8c8c8c' }}>
          <Text type="secondary" style={{ fontSize: 12 }}>依据: {issue.rule}</Text>
        </Space>
        <div style={{ background: '#fafafa', padding: 8, borderRadius: 4, marginTop: 4 }}>
          <Space size={4} align="start">
            <RobotOutlined style={{ color: '#1677ff', marginTop: 2 }} />
            <Paragraph style={{ margin: 0, fontSize: 13 }}>
              {description}
              {animate && active && description.length < issue.description.length && (
                <span style={{ animation: 'blink 1s infinite' }}>▎</span>
              )}
            </Paragraph>
          </Space>
        </div>
        <Divider style={{ margin: '6px 0' }} />
        <Space size={4} align="start">
          <BulbOutlined style={{ color: '#faad14', marginTop: 2 }} />
          <Text style={{ fontSize: 12 }}>{issue.suggestion}</Text>
        </Space>
        {active && (
          <Space style={{ marginTop: 6 }}>
            <Button size="small" type="primary" icon={<CheckOutlined />}>采纳</Button>
            <Button size="small">忽略</Button>
          </Space>
        )}
      </Space>
    </Card>
  )
}
