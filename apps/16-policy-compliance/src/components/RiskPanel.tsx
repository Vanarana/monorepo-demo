import { Tabs, Tag, Typography, List, Empty, Card, Space, Button } from 'antd'
import {
  WarningOutlined,
  BulbOutlined,
  BookOutlined,
  AimOutlined
} from '@ant-design/icons'
import type { Risk, RiskLevel } from '@/mock/risks'
import { useTypewriter } from '@/lib/typewriter'

const { Text, Paragraph } = Typography

interface Props {
  risks: Risk[]
  activeMark?: string
  onPick?: (mark: string) => void
  loading?: boolean
}

const levelTagColor: Record<RiskLevel, string> = { high: 'red', mid: 'orange', low: 'blue' }
const levelText: Record<RiskLevel, string> = { high: '高', mid: '中', low: '低' }

function RiskCard({ risk, active, onPick }: { risk: Risk; active: boolean; onPick?: (m: string) => void }) {
  const typed = useTypewriter(risk.explain, 18, active)
  return (
    <Card
      size="small"
      style={{
        marginBottom: 10,
        border: active ? '1px solid #1677ff' : '1px solid #f0f0f0',
        background: active ? '#f5faff' : '#fff'
      }}
      bodyStyle={{ padding: 12 }}
      onClick={() => onPick?.(risk.mark)}
    >
      <Space size={6} wrap style={{ marginBottom: 6 }}>
        <Tag color={levelTagColor[risk.level]}>{levelText[risk.level]}风险</Tag>
        <Tag color="purple">{risk.type}</Tag>
        <Text type="secondary" style={{ fontSize: 12 }}>
          <AimOutlined /> 第 {risk.line} 行
        </Text>
      </Space>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{risk.title}</div>
      <Paragraph style={{ marginBottom: 0, fontSize: 13, color: '#555', minHeight: 48 }}>
        {active ? typed : risk.explain}
        {active && typed.length < risk.explain.length && <span style={{ color: '#1677ff' }}>▍</span>}
      </Paragraph>
    </Card>
  )
}

export default function RiskPanel({ risks, activeMark, onPick, loading }: Props) {
  if (loading) {
    return (
      <Card style={{ height: '100%' }}>
        <Empty description="AI 正在分析文档，请稍候..." />
      </Card>
    )
  }
  if (!risks.length) {
    return (
      <Card style={{ height: '100%' }}>
        <Empty description="暂无风险数据" />
      </Card>
    )
  }

  return (
    <Card
      size="small"
      style={{ height: '100%' }}
      bodyStyle={{ height: 'calc(100% - 46px)', overflow: 'auto', padding: 12 }}
      title={
        <Space>
          <WarningOutlined style={{ color: '#ff4d4f' }} />
          <span>AI 审核结果</span>
          <Tag color="red">高 {risks.filter((r) => r.level === 'high').length}</Tag>
          <Tag color="orange">中 {risks.filter((r) => r.level === 'mid').length}</Tag>
          <Tag color="blue">低 {risks.filter((r) => r.level === 'low').length}</Tag>
        </Space>
      }
    >
      <Tabs
        size="small"
        defaultActiveKey="risks"
        items={[
          {
            key: 'risks',
            label: (<span><WarningOutlined />风险清单</span>),
            children: (
              <List
                dataSource={risks}
                split={false}
                renderItem={(r) => (
                  <RiskCard risk={r} active={r.mark === activeMark} onPick={onPick} />
                )}
              />
            )
          },
          {
            key: 'suggest',
            label: (<span><BulbOutlined />修改建议</span>),
            children: (
              <List
                dataSource={risks}
                renderItem={(r) => (
                  <List.Item style={{ display: 'block', padding: '8px 0' }}>
                    <Space style={{ marginBottom: 4 }}>
                      <Tag color={levelTagColor[r.level]}>{levelText[r.level]}</Tag>
                      <Text strong>{r.title}</Text>
                    </Space>
                    <Paragraph style={{ marginBottom: 0, color: '#555', fontSize: 13 }}>
                      {r.suggestion}
                    </Paragraph>
                    <Button size="small" type="link" style={{ paddingLeft: 0 }} onClick={() => onPick?.(r.mark)}>
                      定位到第 {r.line} 行
                    </Button>
                  </List.Item>
                )}
              />
            )
          },
          {
            key: 'rules',
            label: (<span><BookOutlined />相关制度</span>),
            children: (
              <List
                dataSource={risks}
                renderItem={(r) => (
                  <List.Item style={{ display: 'block', padding: '8px 0' }}>
                    <Space>
                      <BookOutlined style={{ color: '#1677ff' }} />
                      <Text strong>{r.title}</Text>
                    </Space>
                    <Paragraph type="secondary" style={{ marginBottom: 0, fontSize: 12, marginTop: 4 }}>
                      引用：{r.refRule}
                    </Paragraph>
                  </List.Item>
                )}
              />
            )
          }
        ]}
      />
    </Card>
  )
}
