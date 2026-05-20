import { useMemo, useState } from 'react'
import { Card, Table, Tag, Space, DatePicker, Select, Button, Input, Row, Col, Statistic } from 'antd'
import { SearchOutlined, ExportOutlined, EyeOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { mockHistory, type HistoryItem } from '@/mock/history'

const { RangePicker } = DatePicker

const statusColor: Record<string, string> = {
  已完成: 'green',
  审核中: 'blue',
  已驳回: 'red'
}

const levelText: Record<string, string> = { high: '高', mid: '中', low: '低' }
const levelColor: Record<string, string> = { high: 'red', mid: 'orange', low: 'blue' }

export default function HistoryPage() {
  const [keyword, setKeyword] = useState('')
  const [range, setRange] = useState<[string, string] | null>(null)
  const [level, setLevel] = useState<string | undefined>()

  const filtered = useMemo(() => {
    return mockHistory.filter((it) => {
      if (keyword && !it.fileName.includes(keyword)) return false
      if (level && it.topLevel !== level) return false
      if (range) {
        const d = it.reviewedAt.slice(0, 10)
        if (d < range[0] || d > range[1]) return false
      }
      return true
    })
  }, [keyword, range, level])

  const totalRisk = filtered.reduce((s, x) => s + x.total, 0)
  const totalHigh = filtered.reduce((s, x) => s + x.highCount, 0)

  const columns: ColumnsType<HistoryItem> = [
    { title: '审核编号', dataIndex: 'id', width: 140, fixed: 'left' },
    {
      title: '文件名称',
      dataIndex: 'fileName',
      render: (v, r) => (
        <Space>
          <Tag>{r.docType}</Tag>
          <span>{v}</span>
        </Space>
      )
    },
    { title: '审核人', dataIndex: 'reviewer', width: 150 },
    { title: '审核时间', dataIndex: 'reviewedAt', width: 160, sorter: (a, b) => a.reviewedAt.localeCompare(b.reviewedAt) },
    {
      title: '风险数',
      dataIndex: 'total',
      width: 170,
      render: (_, r) => (
        <Space size={4}>
          <Tag color="red">高 {r.highCount}</Tag>
          <Tag color="orange">中 {r.midCount}</Tag>
          <Tag color="blue">低 {r.lowCount}</Tag>
        </Space>
      )
    },
    {
      title: '最高等级',
      dataIndex: 'topLevel',
      width: 100,
      render: (v: string) => <Tag color={levelColor[v]}>{levelText[v]}</Tag>
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (v: string) => <Tag color={statusColor[v]}>{v}</Tag>
    },
    {
      title: '操作',
      width: 160,
      fixed: 'right',
      render: () => (
        <Space>
          <Button size="small" type="link" icon={<EyeOutlined />}>查看</Button>
          <Button size="small" type="link" icon={<ExportOutlined />}>导出</Button>
        </Space>
      )
    }
  ]

  return (
    <div>
      <Row gutter={12} style={{ marginBottom: 12 }}>
        <Col span={6}>
          <Card size="small"><Statistic title="审核记录" value={filtered.length} suffix="份" /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="累计风险点" value={totalRisk} suffix="项" /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="高风险" value={totalHigh} valueStyle={{ color: '#cf1322' }} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="本月驳回" value={filtered.filter((x) => x.status === '已驳回').length} suffix="份" /></Card>
        </Col>
      </Row>

      <Card
        size="small"
        title="历史审核记录"
        extra={
          <Space wrap>
            <Input
              prefix={<SearchOutlined />}
              placeholder="搜索文件名"
              allowClear
              style={{ width: 200 }}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <RangePicker
              onChange={(_, ds) => {
                if (ds && ds[0] && ds[1]) setRange([ds[0], ds[1]])
                else setRange(null)
              }}
            />
            <Select
              placeholder="风险等级"
              allowClear
              style={{ width: 140 }}
              options={[
                { value: 'high', label: '高风险' },
                { value: 'mid', label: '中风险' },
                { value: 'low', label: '低风险' }
              ]}
              onChange={setLevel}
            />
            <Button icon={<ExportOutlined />}>导出报表</Button>
          </Space>
        }
      >
        <Table<HistoryItem>
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          size="small"
          scroll={{ x: 1100 }}
          pagination={{ pageSize: 8, showSizeChanger: false }}
        />
      </Card>
    </div>
  )
}
