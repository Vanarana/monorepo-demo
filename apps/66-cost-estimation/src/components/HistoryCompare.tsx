import { Card, Row, Col, Statistic, Tag, Empty } from 'antd'
import { BulbOutlined, CalendarOutlined, EnvironmentOutlined } from '@ant-design/icons'
import { findSimilar } from '@/mock/historicalProjects'
import { deviationNarratives } from '@/mock/aiEstimates'
import { useTypewriter } from '@/lib/typewriter'

interface Props {
  type: string | null
  scale: number
  currentTotal: number
  currentUnitCost: number
  unitLabel: string
}

export default function HistoryCompare({ type, scale, currentTotal, currentUnitCost, unitLabel }: Props) {
  if (!type) {
    return (
      <Card size="small">
        <Empty description="请先在「测算工作台」完成一次 AI 测算后再进行对比" />
      </Card>
    )
  }

  const similar = findSimilar(type, scale)
  const narrative = deviationNarratives[type] || deviationNarratives.road
  const { text } = useTypewriter(narrative, 18)

  return (
    <div>
      <Card
        size="small"
        title="📌 当前测算"
        style={{ marginBottom: 16, background: '#f6ffed', borderColor: '#b7eb8f' }}
      >
        <Row gutter={16}>
          <Col span={8}>
            <Statistic title="预测总造价" value={currentTotal / 10000} precision={2} suffix="万元" />
          </Col>
          <Col span={8}>
            <Statistic title={`单方造价 (${unitLabel})`} value={currentUnitCost} precision={0} suffix="元" />
          </Col>
          <Col span={8}>
            <Statistic title="项目规模" value={scale} precision={2} />
          </Col>
        </Row>
      </Card>

      <Card size="small" title="📚 相似历史项目对比" style={{ marginBottom: 16 }}>
        <Row gutter={16}>
          {similar.map((h) => {
            const diff = ((currentUnitCost - h.unitCost) / h.unitCost) * 100
            return (
              <Col span={8} key={h.id}>
                <Card type="inner" size="small" title={h.name}>
                  <div style={{ marginBottom: 6 }}>
                    <Tag icon={<CalendarOutlined />}>{h.year} 年完工</Tag>
                    <Tag icon={<EnvironmentOutlined />} color="blue">
                      {h.location}
                    </Tag>
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 2 }}>
                    <div>
                      规模：<strong>{h.scale}</strong>
                    </div>
                    <div>
                      实际造价：<strong style={{ color: '#cf1322' }}>{h.cost} 万元</strong>
                    </div>
                    <div>
                      单方造价：<strong>{h.unitCost.toLocaleString('zh-CN')} </strong>
                      <span style={{ color: '#999' }}>{h.unitLabel}</span>
                    </div>
                    <div>
                      偏差：
                      <Tag color={Math.abs(diff) < 3 ? 'green' : diff > 0 ? 'orange' : 'cyan'}>
                        {diff >= 0 ? '+' : ''}
                        {diff.toFixed(2)}%
                      </Tag>
                    </div>
                  </div>
                </Card>
              </Col>
            )
          })}
        </Row>
      </Card>

      <Card
        size="small"
        title={
          <span>
            <BulbOutlined style={{ color: '#faad14' }} /> AI 偏差分析
          </span>
        }
      >
        <div style={{ lineHeight: 1.85, fontSize: 13, color: '#333', minHeight: 90 }}>
          {text}
          <span style={{ animation: 'blink 1s infinite' }}>▎</span>
        </div>
      </Card>
    </div>
  )
}
