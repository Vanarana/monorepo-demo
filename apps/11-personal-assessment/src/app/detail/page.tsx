import { useEffect, useMemo, useState } from 'react'
import { Card, Row, Col, Descriptions, Tag, Button, Space, Avatar, Statistic } from 'antd'
import { ArrowLeftOutlined, UserOutlined, BulbOutlined, RocketOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import type { Employee } from '@/mock/employees'
import { getDimensionScores, getHistory } from '@/mock/scores'
import { buildBehaviorAnalysis, buildCareerAdvice } from '@/mock/aiAdvice'
import ScoreRadar from '@/components/ScoreRadar'
import ScoreTimeline from '@/components/ScoreTimeline'
import AICareerAdvice from '@/components/AICareerAdvice'

interface Props {
  employee: Employee
  onBack: () => void
}

export default function DetailPage({ employee, onBack }: Props) {
  const [aiLoading, setAiLoading] = useState(true)

  const dims = useMemo(() => getDimensionScores(employee.id, employee.score), [employee])
  const history = useMemo(() => getHistory(employee.id, employee.score), [employee])
  const behavior = useMemo(() => buildBehaviorAnalysis(employee, dims), [employee, dims])
  const career = useMemo(() => buildCareerAdvice(employee, dims), [employee, dims])

  useEffect(() => {
    setAiLoading(true)
    const t = window.setTimeout(() => setAiLoading(false), 1500)
    return () => window.clearTimeout(t)
  }, [employee.id])

  const yoyPositive = employee.yoyChange >= 0

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Button type="link" icon={<ArrowLeftOutlined />} onClick={onBack} style={{ paddingLeft: 0 }}>
        返回员工列表
      </Button>

      <Card>
        <Row gutter={24} align="middle">
          <Col flex="80px">
            <Avatar size={72} icon={<UserOutlined />} style={{ background: '#1677ff' }} />
          </Col>
          <Col flex="auto">
            <Descriptions
              title={
                <Space>
                  <span style={{ fontSize: 20 }}>{employee.name}</span>
                  <Tag color={employee.rating === '优秀' ? 'green' : employee.rating === '良好' ? 'blue' : 'orange'}>
                    {employee.rating}
                  </Tag>
                </Space>
              }
              column={3}
              size="small"
            >
              <Descriptions.Item label="工号">{employee.empNo}</Descriptions.Item>
              <Descriptions.Item label="部门">{employee.department}</Descriptions.Item>
              <Descriptions.Item label="岗位">{employee.position}</Descriptions.Item>
              <Descriptions.Item label="任职年限">{employee.tenureYears} 年</Descriptions.Item>
              <Descriptions.Item label="评估年度">2025</Descriptions.Item>
              <Descriptions.Item label="所属系列">专业序列</Descriptions.Item>
            </Descriptions>
          </Col>
          <Col flex="220px">
            <Statistic
              title="综合得分"
              value={employee.score}
              precision={1}
              valueStyle={{ color: '#1677ff', fontSize: 36 }}
              suffix={
                <span style={{ fontSize: 14, marginLeft: 8, color: yoyPositive ? '#3f8600' : '#cf1322' }}>
                  {yoyPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                  {Math.abs(employee.yoyChange).toFixed(1)}
                </span>
              }
            />
          </Col>
        </Row>
      </Card>

      <Row gutter={16}>
        <Col span={16}>
          <Card title="多维度评分">
            <ScoreRadar data={dims} />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="历史考核（近 3 年）">
            <ScoreTimeline records={history} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <AICareerAdvice
            title="AI 综合行为表现分析"
            icon={<BulbOutlined style={{ color: '#faad14', marginRight: 8 }} />}
            text={behavior}
            loading={aiLoading}
          />
        </Col>
        <Col span={12}>
          <AICareerAdvice
            title="AI 职业生涯建议"
            icon={<RocketOutlined style={{ color: '#1677ff', marginRight: 8 }} />}
            text={career}
            loading={aiLoading}
          />
        </Col>
      </Row>
    </Space>
  )
}
