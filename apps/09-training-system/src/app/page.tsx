import { useState } from 'react'
import { Card, Col, Row, Statistic, Space, Alert, Empty } from 'antd'
import {
  TeamOutlined,
  ApartmentOutlined,
  SafetyCertificateOutlined,
  ClockCircleOutlined
} from '@ant-design/icons'
import TalentStructure from '@/components/TalentStructure'
import NeedsAnalysisCard from '@/components/NeedsAnalysisCard'
import AIGenerateBtn from '@/components/AIGenerateBtn'
import { byDepartment, byLevel, byPosition, overviewStats } from '@/mock/talents'
import { aiIdentifiedNeeds } from '@/mock/needs'

export default function HomePage() {
  const [loading, setLoading] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const runAnalysis = () => {
    setLoading(true)
    setRevealed(false)
    window.setTimeout(() => {
      setLoading(false)
      setRevealed(true)
    }, 1500)
  }

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Row gutter={16}>
        <Col span={6}>
          <Card size="small">
            <Statistic title="员工总数" value={overviewStats.totalEmployees} prefix={<TeamOutlined />} suffix="人" />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic title="部门数" value={overviewStats.departments} prefix={<ApartmentOutlined />} suffix="个" />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title="培训覆盖率"
              value={overviewStats.coverage}
              prefix={<SafetyCertificateOutlined />}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title="平均培训时长"
              value={overviewStats.avgHours}
              prefix={<ClockCircleOutlined />}
              suffix="h / 人 / 年"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={8}>
          <TalentStructure title="按岗位分布" data={byPosition} />
        </Col>
        <Col span={8}>
          <TalentStructure title="按职级分布" data={byLevel} />
        </Col>
        <Col span={8}>
          <TalentStructure title="按部门分布" data={byDepartment} />
        </Col>
      </Row>

      <Card
        title="AI 培训需求识别"
        extra={<AIGenerateBtn loading={loading} onClick={runAnalysis} />}
      >
        {!revealed && !loading && (
          <Empty description="点击右上角按钮，AI 将结合人才结构分析培训需求" />
        )}
        {loading && (
          <Alert
            type="info"
            showIcon
            message="AI 正在分析企业人才结构与业务战略，智能识别培训要点与难点..."
          />
        )}
        {revealed && (
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <Alert
              type="success"
              showIcon
              message={`已识别 ${aiIdentifiedNeeds.length} 项关键培训需求，覆盖能力缺口、战略匹配、梯队建设等维度`}
            />
            {aiIdentifiedNeeds.map((n, i) => (
              <NeedsAnalysisCard key={n.title} need={n} index={i} animate />
            ))}
          </Space>
        )}
      </Card>
    </Space>
  )
}
