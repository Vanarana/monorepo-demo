import { Card, Row, Col, Statistic, Input, Space, Alert } from 'antd'
import { SearchOutlined, FileSearchOutlined, CheckCircleOutlined, WarningOutlined, PercentageOutlined } from '@ant-design/icons'
import { useMemo, useState } from 'react'
import TaskList from '@/components/TaskList'
import { auditTasks, taskStats } from '@/mock/auditTasks'

interface Props {
  onView: (id: string) => void
}

export default function TaskListPage({ onView }: Props) {
  const [kw, setKw] = useState('')
  const stats = useMemo(() => taskStats(), [])
  const filtered = useMemo(
    () =>
      auditTasks.filter(
        (t) =>
          !kw ||
          t.name.includes(kw) ||
          t.project.includes(kw) ||
          t.id.includes(kw) ||
          t.contractId.includes(kw),
      ),
    [kw],
  )

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Alert
        type="info"
        showIcon
        message="AI 辅助比对说明"
        description="系统自动对会计凭证、发票、银行流水进行一致性比对，并从合同中提取关键条款，与付款、验收、履约记录交叉核查。请重点关注异常数 > 0 的任务。"
      />
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="待比对 / 进行中"
              value={stats.pending}
              prefix={<FileSearchOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="已完成比对"
              value={stats.done}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="累计异常项"
              value={stats.abnormal}
              valueStyle={{ color: '#cf1322' }}
              prefix={<WarningOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均一致率"
              value={(stats.rate * 100).toFixed(1)}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
              prefix={<PercentageOutlined />}
            />
          </Card>
        </Col>
      </Row>
      <Card
        title="比对任务列表"
        extra={
          <Input
            allowClear
            placeholder="搜索任务/项目/合同号"
            prefix={<SearchOutlined />}
            value={kw}
            onChange={(e) => setKw(e.target.value)}
            style={{ width: 260 }}
          />
        }
      >
        <TaskList data={filtered} onView={onView} />
      </Card>
    </Space>
  )
}
