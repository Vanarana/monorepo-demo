import { useMemo } from 'react'
import { Card, Col, Row, Statistic, Space, Typography, Button } from 'antd'
import {
  FileTextOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  PlusOutlined,
} from '@ant-design/icons'
import { drawings } from '@/mock/drawings'
import DrawingList from '@/components/DrawingList'

const { Title, Paragraph } = Typography

interface Props {
  onOpen: (id: string) => void
}

export default function HomePage({ onOpen }: Props) {
  const stats = useMemo(() => {
    const total = drawings.length
    const done = drawings.filter((d) => d.status === 'done').length
    const issueCount = drawings.reduce((s, d) => s + d.issueCount, 0)
    const critical = drawings.reduce((s, d) => s + d.criticalCount, 0)
    return { total, done, issueCount, critical }
  }, [])

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <div>
        <Title level={3} style={{ marginBottom: 4 }}>图纸审查工作台</Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          AI 辅助检查施工图纸问题，自动比对国标规范，形成结构化的问题审查清单。
        </Paragraph>
      </div>

      <Row gutter={16}>
        <Col xs={12} md={6}>
          <Card>
            <Statistic title="图纸总数" value={stats.total} prefix={<FileTextOutlined />} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card>
            <Statistic
              title="已审查"
              value={stats.done}
              suffix={`/ ${stats.total}`}
              valueStyle={{ color: '#52c41a' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card>
            <Statistic
              title="问题总数"
              value={stats.issueCount}
              valueStyle={{ color: '#faad14' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card>
            <Statistic
              title="严重问题"
              value={stats.critical}
              valueStyle={{ color: '#ff4d4f' }}
              prefix={<WarningOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card
        title="图纸列表"
        extra={
          <Button type="primary" icon={<PlusOutlined />}>
            上传图纸
          </Button>
        }
      >
        <DrawingList drawings={drawings} onOpen={onOpen} />
      </Card>
    </Space>
  )
}
