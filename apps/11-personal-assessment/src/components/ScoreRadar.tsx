import { Progress, Row, Col, Typography } from 'antd'
import type { DimensionScore } from '@/mock/scores'

const { Text } = Typography

interface Props {
  data: DimensionScore[]
}

const colorOf = (v: number) => (v >= 90 ? '#52c41a' : v >= 75 ? '#1677ff' : '#fa8c16')

export default function ScoreRadar({ data }: Props) {
  return (
    <Row gutter={[16, 16]} justify="space-around">
      {data.map((d) => (
        <Col key={d.dimension} style={{ textAlign: 'center' }}>
          <Progress
            type="dashboard"
            percent={d.score}
            size={120}
            strokeColor={colorOf(d.score)}
            format={(p) => <span style={{ fontSize: 20, fontWeight: 600 }}>{p}</span>}
          />
          <div style={{ marginTop: 8 }}>
            <Text strong>{d.dimension}</Text>
          </div>
        </Col>
      ))}
    </Row>
  )
}
