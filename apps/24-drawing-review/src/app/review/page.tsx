import { useEffect, useMemo, useState } from 'react'
import {
  Button,
  Card,
  Col,
  Row,
  Space,
  Steps,
  Tag,
  Typography,
  Spin,
  Descriptions,
  message,
} from 'antd'
import { ArrowLeftOutlined, ReloadOutlined, ExportOutlined, RobotOutlined } from '@ant-design/icons'
import { getDrawing } from '@/mock/drawings'
import { getIssuesByDrawing } from '@/mock/issues'
import DrawingCanvas from '@/components/DrawingCanvas'
import IssueList from '@/components/IssueList'

const { Title, Text } = Typography

interface Props {
  drawingId: string
  onBack: () => void
}

const STEP_TITLES = ['图纸解析', '规范比对', '问题识别', '生成清单']

export default function ReviewPage({ drawingId, onBack }: Props) {
  const drawing = getDrawing(drawingId)
  const issues = useMemo(() => (drawing ? getIssuesByDrawing(drawing.id) : []), [drawing])

  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(true)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [animate, setAnimate] = useState(true)

  // initial pipeline animation
  useEffect(() => {
    setLoading(true)
    setStep(0)
    const timers: number[] = []
    timers.push(window.setTimeout(() => setStep(1), 400))
    timers.push(window.setTimeout(() => setStep(2), 900))
    timers.push(window.setTimeout(() => setStep(3), 1400))
    timers.push(window.setTimeout(() => {
      setLoading(false)
      if (issues[0]) setActiveId(issues[0].id)
    }, 1800))
    return () => timers.forEach(window.clearTimeout)
  }, [drawingId, issues])

  if (!drawing) {
    return (
      <Card>
        <Text type="danger">未找到图纸 {drawingId}</Text>
        <Button type="link" onClick={onBack}>返回</Button>
      </Card>
    )
  }

  const handleReReview = () => {
    setLoading(true)
    setStep(0)
    setAnimate(true)
    setActiveId(null)
    const t1 = window.setTimeout(() => setStep(1), 400)
    const t2 = window.setTimeout(() => setStep(2), 900)
    const t3 = window.setTimeout(() => setStep(3), 1400)
    const t4 = window.setTimeout(() => {
      setLoading(false)
      if (issues[0]) setActiveId(issues[0].id)
      message.success('AI 重新审查完成')
    }, 2000)
    return () => [t1, t2, t3, t4].forEach(window.clearTimeout)
  }

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Space style={{ justifyContent: 'space-between', width: '100%' }}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={onBack}>返回列表</Button>
          <Title level={4} style={{ margin: 0 }}>{drawing.name}</Title>
          <Tag color="blue">{drawing.code}</Tag>
          <Tag>{drawing.version}</Tag>
        </Space>
        <Space>
          <Button icon={<ExportOutlined />}>导出清单</Button>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            loading={loading}
            onClick={handleReReview}
          >
            AI 重新审查
          </Button>
        </Space>
      </Space>

      <Card size="small">
        <Steps
          size="small"
          current={step}
          status={loading ? 'process' : 'finish'}
          items={STEP_TITLES.map((t) => ({ title: t }))}
        />
      </Card>

      <Card size="small">
        <Descriptions size="small" column={4}>
          <Descriptions.Item label="专业">{drawing.discipline}</Descriptions.Item>
          <Descriptions.Item label="版本">{drawing.version}</Descriptions.Item>
          <Descriptions.Item label="审图员">{drawing.reviewer}</Descriptions.Item>
          <Descriptions.Item label="问题数">
            <Text strong style={{ color: '#faad14' }}>{issues.length}</Text>
            <Text type="secondary"> / 严重 </Text>
            <Text strong style={{ color: '#ff4d4f' }}>{drawing.criticalCount}</Text>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Row gutter={16}>
        <Col xs={24} lg={17}>
          <Card
            title={
              <Space>
                <RobotOutlined style={{ color: '#1677ff' }} />
                <span>图纸审查视图</span>
              </Space>
            }
            bodyStyle={{ background: '#fafafa', padding: 16 }}
          >
            <Spin spinning={loading} tip="AI 解析中...">
              <DrawingCanvas
                drawingName={drawing.name}
                issues={loading ? [] : issues}
                activeId={activeId}
                onSelect={(id) => { setActiveId(id); setAnimate(false) }}
              />
            </Spin>
          </Card>
        </Col>
        <Col xs={24} lg={7}>
          <Card title="AI 审查清单" bodyStyle={{ padding: 12 }}>
            <Spin spinning={loading}>
              <IssueList
                issues={issues}
                activeId={activeId}
                onSelect={(id) => { setActiveId(id); setAnimate(true) }}
                animate={animate}
              />
            </Spin>
          </Card>
        </Col>
      </Row>
    </Space>
  )
}
