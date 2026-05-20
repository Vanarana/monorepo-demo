import { Col, Row, Space } from 'antd'
import EvalSummaryCard from '@/components/EvalSummaryCard'
import DeptDistribution from '@/components/DeptDistribution'
import DimensionRadar from '@/components/DimensionRadar'
import AIAnalysisCard from '@/components/AIAnalysisCard'
import { AI_OVERVIEW_INSIGHTS, getOverallDimensionAvg } from '@/mock/evaluations'

export default function OverviewPage() {
  const overall = getOverallDimensionAvg()
  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <EvalSummaryCard />
      <Row gutter={16}>
        <Col span={12}>
          <DeptDistribution />
        </Col>
        <Col span={12}>
          <DimensionRadar scores={overall} title="总体维度统计（五维平均）" />
        </Col>
      </Row>
      <AIAnalysisCard title="AI 总体趋势分析" lines={AI_OVERVIEW_INSIGHTS} />
    </Space>
  )
}
