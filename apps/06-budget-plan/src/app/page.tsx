import { Row, Col, Card, Statistic, Button, Space } from 'antd'
import { WalletOutlined, RiseOutlined, PercentageOutlined, WarningOutlined, ArrowRightOutlined } from '@ant-design/icons'
import BudgetTable from '@/components/BudgetTable'
import AIInsightCard from '@/components/AIInsightCard'
import { summary } from '@/mock/budgets'
import type { ViewKey } from './layout'

const wan = (n: number) => +(n / 10000).toFixed(2)

export default function HomePage({ onNavigate }: { onNavigate: (k: ViewKey) => void }) {
  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Row gutter={16}>
        <Col span={6}>
          <Card><Statistic title="总预算 (万元)" value={wan(summary.totalPlanned)} precision={2} prefix={<WalletOutlined />} valueStyle={{ color: '#1677ff' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="已执行 (万元)" value={wan(summary.totalActual)} precision={2} prefix={<RiseOutlined />} valueStyle={{ color: '#52c41a' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="执行率" value={summary.executionRate} suffix="%" prefix={<PercentageOutlined />} valueStyle={{ color: '#faad14' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="预警事项" value={summary.alertCount} suffix="项" prefix={<WarningOutlined />} valueStyle={{ color: '#cf1322' }} /></Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={15}>
          <Card title="部门预算执行明细" extra={<Button type="link">导出报表</Button>}>
            <BudgetTable />
          </Card>
        </Col>
        <Col span={9}>
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <AIInsightCard />
            <Card>
              <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                <span>查看 AI 完整分析与对话</span>
                <Button type="primary" icon={<ArrowRightOutlined />} onClick={() => onNavigate('analysis')}>进入分析</Button>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>
    </Space>
  )
}
