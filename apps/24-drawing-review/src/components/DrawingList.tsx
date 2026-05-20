import { Card, Col, Row, Badge, Tag, Typography, Button, Space, Empty } from 'antd'
import { FileSearchOutlined, UploadOutlined } from '@ant-design/icons'
import type { Drawing } from '@/mock/drawings'

const { Text, Title } = Typography

interface Props {
  drawings: Drawing[]
  onOpen: (id: string) => void
}

function statusTag(status: Drawing['status']) {
  if (status === 'done') return <Tag color="green">已审查</Tag>
  if (status === 'reviewing') return <Tag color="processing">审查中</Tag>
  return <Tag color="default">待审查</Tag>
}

export default function DrawingList({ drawings, onOpen }: Props) {
  if (drawings.length === 0) {
    return <Empty description="暂无图纸" />
  }
  return (
    <Row gutter={[16, 16]}>
      {drawings.map((d) => (
        <Col key={d.id} xs={24} sm={12} md={8} lg={6}>
          <Badge.Ribbon text={`${d.issueCount} 问题`} color={d.criticalCount > 0 ? 'red' : 'gold'}>
            <Card
              hoverable
              onClick={() => onOpen(d.id)}
              cover={
                <div
                  style={{
                    height: 140,
                    background: `linear-gradient(135deg, ${d.cover} 0%, #f5f5f5 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#595959',
                    flexDirection: 'column',
                    borderBottom: '1px solid #f0f0f0',
                  }}
                >
                  <FileSearchOutlined style={{ fontSize: 40, marginBottom: 8 }} />
                  <Text strong style={{ color: '#595959' }}>{d.discipline}施工图</Text>
                </div>
              }
              actions={[
                <Button type="link" key="review" icon={<UploadOutlined />}>
                  打开审查
                </Button>,
              ]}
            >
              <Card.Meta
                title={<Text ellipsis style={{ maxWidth: 220 }}>{d.name}</Text>}
                description={
                  <Space direction="vertical" size={2} style={{ width: '100%' }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>{d.code} · {d.version}</Text>
                    <Space size={4} wrap>
                      {statusTag(d.status)}
                      {d.criticalCount > 0 && <Tag color="red">严重 {d.criticalCount}</Tag>}
                    </Space>
                    <Text type="secondary" style={{ fontSize: 12 }}>审图: {d.reviewer}</Text>
                  </Space>
                }
              />
            </Card>
          </Badge.Ribbon>
        </Col>
      ))}
      <Col xs={24} sm={12} md={8} lg={6}>
        <Card
          hoverable
          style={{ height: '100%', borderStyle: 'dashed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          bodyStyle={{ textAlign: 'center', padding: 48 }}
        >
          <UploadOutlined style={{ fontSize: 36, color: '#bfbfbf' }} />
          <Title level={5} style={{ marginTop: 12, color: '#8c8c8c' }}>上传新图纸</Title>
          <Text type="secondary" style={{ fontSize: 12 }}>支持 .dwg / .pdf</Text>
        </Card>
      </Col>
    </Row>
  )
}
