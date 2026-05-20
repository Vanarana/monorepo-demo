import { useMemo, useState } from 'react'
import { Table, Tag, Button, Select, Space, Card, Row, Col, Statistic } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { ArrowUpOutlined, ArrowDownOutlined, EyeOutlined, TeamOutlined, TrophyOutlined, RiseOutlined, WarningOutlined } from '@ant-design/icons'
import { employees, departments, type Employee, type Rating } from '@/mock/employees'

interface Props {
  onView: (emp: Employee) => void
}

const ratingColor: Record<Rating, string> = {
  优秀: 'green',
  良好: 'blue',
  待改进: 'orange'
}

export default function EmployeeList({ onView }: Props) {
  const [dept, setDept] = useState<string | undefined>()
  const [rating, setRating] = useState<Rating | undefined>()

  const filtered = useMemo(
    () => employees.filter((e) => (dept ? e.department === dept : true) && (rating ? e.rating === rating : true)),
    [dept, rating]
  )

  const stats = useMemo(() => {
    const total = employees.length
    const excellent = employees.filter((e) => e.rating === '优秀').length
    const good = employees.filter((e) => e.rating === '良好').length
    const poor = employees.filter((e) => e.rating === '待改进').length
    return { total, excellent, good, poor }
  }, [])

  const columns: ColumnsType<Employee> = [
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '部门', dataIndex: 'department', width: 140 },
    { title: '岗位', dataIndex: 'position', width: 180 },
    {
      title: '综合得分',
      dataIndex: 'score',
      width: 120,
      sorter: (a, b) => a.score - b.score,
      render: (v: number) => <span style={{ fontWeight: 600 }}>{v.toFixed(1)}</span>
    },
    {
      title: '评级',
      dataIndex: 'rating',
      width: 100,
      render: (r: Rating) => <Tag color={ratingColor[r]}>{r}</Tag>
    },
    {
      title: '同比变化',
      dataIndex: 'yoyChange',
      width: 130,
      render: (v: number) => (
        <span style={{ color: v >= 0 ? '#3f8600' : '#cf1322' }}>
          {v >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {Math.abs(v).toFixed(1)} pt
        </span>
      )
    },
    {
      title: '操作',
      key: 'op',
      width: 130,
      fixed: 'right',
      render: (_, rec) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => onView(rec)}>
          查看详情
        </Button>
      )
    }
  ]

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic title="员工总数" value={stats.total} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="优秀" value={stats.excellent} valueStyle={{ color: '#3f8600' }} prefix={<TrophyOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="良好" value={stats.good} valueStyle={{ color: '#1677ff' }} prefix={<RiseOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="待改进" value={stats.poor} valueStyle={{ color: '#cf1322' }} prefix={<WarningOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card
        title="员工考核列表"
        extra={
          <Space>
            <Select
              placeholder="筛选部门"
              allowClear
              style={{ width: 160 }}
              value={dept}
              onChange={setDept}
              options={departments.map((d) => ({ label: d, value: d }))}
            />
            <Select
              placeholder="筛选评级"
              allowClear
              style={{ width: 140 }}
              value={rating}
              onChange={(v) => setRating(v as Rating | undefined)}
              options={[
                { label: '优秀', value: '优秀' },
                { label: '良好', value: '良好' },
                { label: '待改进', value: '待改进' }
              ]}
            />
          </Space>
        }
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 8 }}
          scroll={{ x: 900 }}
        />
      </Card>
    </Space>
  )
}
