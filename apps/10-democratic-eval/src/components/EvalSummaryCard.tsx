import { Card, Col, Row, Statistic } from 'antd'
import {
  TeamOutlined,
  FileDoneOutlined,
  LineChartOutlined,
  WarningOutlined,
} from '@ant-design/icons'
import { SUMMARY } from '@/mock/evaluations'

export default function EvalSummaryCard() {
  const items = [
    { title: '参评人数', value: SUMMARY.totalParticipants, icon: <TeamOutlined />, color: '#1677ff' },
    { title: '有效问卷', value: SUMMARY.validForms, icon: <FileDoneOutlined />, color: '#52c41a' },
    { title: '平均得分', value: SUMMARY.avgScore, precision: 1, icon: <LineChartOutlined />, color: '#722ed1' },
    { title: '异常预警', value: SUMMARY.alerts, icon: <WarningOutlined />, color: '#fa8c16' },
  ]
  return (
    <Row gutter={16}>
      {items.map((it) => (
        <Col span={6} key={it.title}>
          <Card>
            <Statistic
              title={it.title}
              value={it.value}
              precision={(it as any).precision}
              prefix={<span style={{ color: it.color, marginRight: 8 }}>{it.icon}</span>}
              valueStyle={{ color: it.color }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  )
}
