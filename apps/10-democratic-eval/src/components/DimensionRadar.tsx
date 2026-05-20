import { Card, Col, Progress, Row, Tooltip, Typography } from 'antd'
import { DIMENSIONS } from '@/mock/dimensions'

const { Text } = Typography

interface Props {
  scores: Record<string, number>
  title?: string
}

/**
 * 多维度"雷达"：用 antd 环形 Progress 模拟五维得分展示。
 */
export default function DimensionRadar({ scores, title = '测评维度分析' }: Props) {
  return (
    <Card title={title} size="small">
      <Row gutter={[16, 16]} justify="space-around">
        {DIMENSIONS.map((d) => {
          const v = scores[d.key] ?? 0
          const color = v >= 90 ? '#52c41a' : v >= 85 ? '#1677ff' : '#fa8c16'
          return (
            <Col key={d.key} style={{ textAlign: 'center' }}>
              <Tooltip title={d.description}>
                <Progress
                  type="circle"
                  size={96}
                  percent={v}
                  strokeColor={color}
                  format={(p) => <span style={{ fontSize: 16 }}>{p}</span>}
                />
              </Tooltip>
              <div style={{ marginTop: 8 }}>
                <Text strong>{d.label}</Text>
              </div>
            </Col>
          )
        })}
      </Row>
    </Card>
  )
}
