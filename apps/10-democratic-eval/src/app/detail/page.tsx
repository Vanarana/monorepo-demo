import { useMemo, useState } from 'react'
import { Card, Col, Row, Select, Space, Table, Tag } from 'antd'
import DimensionRadar from '@/components/DimensionRadar'
import AIAnalysisCard from '@/components/AIAnalysisCard'
import { DEPT_EVALS, getDeptAnalysis } from '@/mock/evaluations'
import { DIMENSIONS } from '@/mock/dimensions'

export default function DetailPage() {
  const [dept, setDept] = useState(DEPT_EVALS[0].dept)
  const current = useMemo(() => DEPT_EVALS.find((d) => d.dept === dept)!, [dept])

  const rows = DIMENSIONS.map((d) => {
    const cur = current.scores[d.key]
    const last = current.lastYearScores[d.key]
    const delta = cur - last
    return {
      key: d.key,
      label: d.label,
      desc: d.description,
      cur,
      last,
      delta,
    }
  })

  const analysis = getDeptAnalysis(dept)

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Card size="small">
        <Space>
          <span>选择部室：</span>
          <Select
            value={dept}
            onChange={setDept}
            style={{ width: 220 }}
            options={DEPT_EVALS.map((d) => ({ value: d.dept, label: d.dept }))}
          />
          <Tag color="blue">编制 {current.headcount}</Tag>
          <Tag color="green">有效问卷 {current.validForms}</Tag>
          <Tag color="purple">平均 {current.avgScore.toFixed(1)} 分</Tag>
        </Space>
      </Card>

      <Row gutter={16}>
        <Col span={14}>
          <Card title={`${dept} · 维度同比对比`} size="small">
            <Table
              size="small"
              pagination={false}
              dataSource={rows}
              columns={[
                { title: '测评维度', dataIndex: 'label', width: 110 },
                { title: '维度说明', dataIndex: 'desc' },
                { title: '本年', dataIndex: 'cur', width: 70, align: 'right' },
                { title: '上年', dataIndex: 'last', width: 70, align: 'right' },
                {
                  title: '同比',
                  dataIndex: 'delta',
                  width: 90,
                  align: 'right',
                  render: (v: number) => (
                    <Tag color={v > 0 ? 'green' : v < 0 ? 'orange' : 'default'}>
                      {v > 0 ? `+${v}` : v}
                    </Tag>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
        <Col span={10}>
          <DimensionRadar scores={current.scores} title={`${dept} 五维得分`} />
        </Col>
      </Row>

      <AIAnalysisCard
        title={`${dept} · 履职与协调沟通深化分析`}
        lines={analysis}
        hint="以上为基于匿名问卷的群体统计分析，仅反映部室层面趋势，不针对任何个人。"
      />
    </Space>
  )
}
