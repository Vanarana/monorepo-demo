import { Card, Statistic, Row, Col, Progress, Tag } from 'antd'
import { RiseOutlined, BulbOutlined } from '@ant-design/icons'
import { useTypewriter } from '@/lib/typewriter'
import { estimateNarratives } from '@/mock/aiEstimates'

interface Props {
  total: number // 元
  type: string
  unitLabel: string
  unitCost: number
}

export default function EstimateResult({ total, type, unitLabel, unitCost }: Props) {
  const lowBound = total * 0.94
  const highBound = total * 1.07
  const confidence = 91.5
  const narrative = estimateNarratives[type] || estimateNarratives.road
  const { text } = useTypewriter(narrative, 18)

  return (
    <Card title="💰 AI 测算结果" size="small">
      <Row gutter={16}>
        <Col span={8}>
          <Card type="inner" size="small">
            <Statistic
              title="预测总造价"
              value={total / 10000}
              precision={2}
              suffix="万元"
              valueStyle={{ color: '#cf1322', fontSize: 32 }}
              prefix={<RiseOutlined />}
            />
            <div style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
              置信区间：{(lowBound / 10000).toFixed(2)} ~ {(highBound / 10000).toFixed(2)} 万元
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card type="inner" size="small">
            <Statistic
              title={`单方造价（${unitLabel}）`}
              value={unitCost}
              precision={0}
              suffix="元"
              valueStyle={{ color: '#1677ff', fontSize: 32 }}
            />
            <div style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
              <Tag color="blue">同类项目均值偏差 +1.2%</Tag>
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card type="inner" size="small">
            <div style={{ color: '#666', fontSize: 14, marginBottom: 8 }}>AI 模型置信度</div>
            <Progress type="dashboard" percent={confidence} size={120} />
          </Card>
        </Col>
      </Row>

      <Card
        type="inner"
        size="small"
        title={
          <span>
            <BulbOutlined style={{ color: '#faad14' }} /> AI 测算说明
          </span>
        }
        style={{ marginTop: 16 }}
      >
        <div style={{ lineHeight: 1.85, fontSize: 13, color: '#333', minHeight: 90 }}>
          {text}
          <span style={{ animation: 'blink 1s infinite' }}>▎</span>
        </div>
      </Card>
    </Card>
  )
}
