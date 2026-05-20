import { Table, Tag, Progress } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { budgets, type BudgetItem } from '@/mock/budgets'

const fmt = (n: number) => `¥${(n / 10000).toFixed(2)} 万`

const statusColor: Record<BudgetItem['status'], string> = {
  正常: 'green',
  预警: 'orange',
  超支: 'red'
}

const columns: ColumnsType<BudgetItem> = [
  { title: '编号', dataIndex: 'key', width: 80 },
  { title: '部门', dataIndex: 'dept', width: 110 },
  { title: '科目', dataIndex: 'category', width: 130 },
  { title: '计划', dataIndex: 'planned', render: fmt, align: 'right' },
  { title: '实际', dataIndex: 'actual', render: fmt, align: 'right' },
  {
    title: '偏差',
    dataIndex: 'variance',
    align: 'right',
    render: (v: number) => (
      <span style={{ color: v > 0 ? '#cf1322' : '#3f8600' }}>
        {v > 0 ? '+' : ''}{fmt(v)}
      </span>
    )
  },
  {
    title: '执行率',
    dataIndex: 'variancePct',
    width: 160,
    render: (_, r) => {
      const rate = +((r.actual / r.planned) * 100).toFixed(1)
      const color = rate > 115 ? '#cf1322' : rate > 105 ? '#faad14' : '#52c41a'
      return <Progress percent={Math.min(rate, 150)} size="small" strokeColor={color} format={() => `${rate}%`} />
    }
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
    render: (s: BudgetItem['status']) => <Tag color={statusColor[s]}>{s}</Tag>
  }
]

export default function BudgetTable() {
  return <Table columns={columns} dataSource={budgets} size="middle" pagination={false} scroll={{ y: 380 }} />
}
