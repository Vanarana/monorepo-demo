import { Card, Row, Col, Statistic, Table, Button, Space, Tag, Divider, Spin } from 'antd'
import { ArrowLeftOutlined, CheckCircleOutlined, RobotOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import type { BudgetRow } from './BudgetForm'
import { useTypewriter } from '@/lib/typewriter'
import { aiRationale } from '@/mock/aiSuggestions'

interface Props {
  rows: BudgetRow[]
  onBack: () => void
}

export default function DraftPreview({ rows, onBack }: Props) {
  const [aiReady, setAiReady] = useState(false)
  const { displayed, done } = useTypewriter(aiRationale, 25, aiReady)

  useEffect(() => {
    const t = setTimeout(() => setAiReady(true), 800)
    return () => clearTimeout(t)
  }, [])

  const totalBudget = rows.reduce((sum, r) => sum + (r.thisYearBudget ?? 0), 0)
  const totalLastYear = rows.reduce((sum, r) => sum + (r.lastYearActual ?? 0), 0)
  const departmentCount = new Set(rows.map((r) => r.department)).size
  const itemCount = rows.length
  const overallYoy = totalLastYear ? Number((((totalBudget - totalLastYear) / totalLastYear) * 100).toFixed(2)) : 0

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={onBack}>返回编制</Button>
        <Tag color="success" icon={<CheckCircleOutlined />}>草案已生成</Tag>
      </Space>

      <Card title="预算草案 · 总览" style={{ marginBottom: 16 }}>
        <Row gutter={16}>
          <Col span={6}>
            <Statistic title="总预算 (万元)" value={totalBudget} precision={0} valueStyle={{ color: '#1677ff' }} />
          </Col>
          <Col span={6}>
            <Statistic title="上年实际 (万元)" value={totalLastYear} precision={0} />
          </Col>
          <Col span={6}>
            <Statistic
              title="整体同比"
              value={overallYoy}
              precision={2}
              suffix="%"
              valueStyle={{ color: overallYoy >= 0 ? '#cf1322' : '#3f8600' }}
            />
          </Col>
          <Col span={3}>
            <Statistic title="涉及部门" value={departmentCount} suffix="个" />
          </Col>
          <Col span={3}>
            <Statistic title="预算项目" value={itemCount} suffix="项" />
          </Col>
        </Row>
      </Card>

      <Card title="预算明细" style={{ marginBottom: 16 }}>
        <Table<BudgetRow>
          dataSource={rows.map((r, i) => ({ ...r, key: i }))}
          pagination={false}
          size="middle"
          columns={[
            { title: '部门', dataIndex: 'department', width: 140 },
            { title: '费用类别', dataIndex: 'category', width: 120 },
            { title: '上年实际', dataIndex: 'lastYearActual', width: 110, render: (v) => `${v ?? 0} 万` },
            {
              title: '今年预算',
              dataIndex: 'thisYearBudget',
              width: 110,
              render: (v) => <span style={{ fontWeight: 600, color: '#1677ff' }}>{v ?? 0} 万</span>
            },
            {
              title: '同比',
              dataIndex: 'yoy',
              width: 100,
              render: (v: number) => {
                if (v == null) return '-'
                const color = v >= 0 ? '#cf1322' : '#3f8600'
                return <span style={{ color }}>{v > 0 ? '+' : ''}{v}%</span>
              }
            },
            { title: '备注', dataIndex: 'remark' }
          ]}
        />
      </Card>

      <Card
        title={
          <Space>
            <RobotOutlined style={{ color: '#722ed1' }} />
            <span>AI 编制说明</span>
            {!done && aiReady && <Tag color="processing">生成中</Tag>}
            {done && <Tag color="success">已完成</Tag>}
          </Space>
        }
      >
        {!aiReady ? (
          <Space>
            <Spin /> <span style={{ color: '#888' }}>AI 正在分析预算结构...</span>
          </Space>
        ) : (
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: 14, minHeight: 200 }}>
            {displayed}
            {!done && <span style={{ borderRight: '2px solid #1677ff', marginLeft: 2 }}>&nbsp;</span>}
          </div>
        )}
        <Divider />
        <Space>
          <Button type="primary">提交审批</Button>
          <Button>导出 Excel</Button>
        </Space>
      </Card>
    </div>
  )
}
