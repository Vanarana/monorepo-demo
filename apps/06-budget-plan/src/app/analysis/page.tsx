import { Card, Row, Col, Statistic, Space, Button, Avatar, Spin, Progress, Tag, Typography } from 'antd'
import { RobotOutlined, UserOutlined, ArrowLeftOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { budgets, summary } from '@/mock/budgets'
import { conversation } from '@/mock/insights'
import { useTypewriter } from '@/lib/typewriter'
import type { ViewKey } from '../layout'

const { Text, Paragraph } = Typography

function ChatBubble({ role, text, active }: { role: string; text: string; active: boolean }) {
  const isAI = role === 'ai'
  const tw = useTypewriter(text, 18, active && isAI)
  const shown = isAI ? tw.text : text
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexDirection: isAI ? 'row' : 'row-reverse' }}>
      <Avatar icon={isAI ? <RobotOutlined /> : <UserOutlined />} style={{ background: isAI ? '#1677ff' : '#52c41a', flexShrink: 0 }} />
      <div style={{
        background: isAI ? '#f0f5ff' : '#f6ffed',
        padding: '10px 14px',
        borderRadius: 8,
        maxWidth: '75%',
        lineHeight: 1.7
      }}>
        {shown}
        {isAI && !tw.done && active && <span style={{ opacity: 0.5 }}>▌</span>}
      </div>
    </div>
  )
}

export default function AnalysisPage({ onNavigate }: { onNavigate: (k: ViewKey) => void }) {
  const [loading, setLoading] = useState(true)
  const [chatIdx, setChatIdx] = useState(0)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1500)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (loading) return
    if (chatIdx >= conversation.length - 1) return
    const cur = conversation[chatIdx]
    const delay = cur.role === 'ai' ? cur.text.length * 18 + 400 : 600
    const t = window.setTimeout(() => setChatIdx(i => i + 1), delay)
    return () => window.clearTimeout(t)
  }, [chatIdx, loading])

  const sorted = [...budgets].sort((a, b) => b.variancePct - a.variancePct).slice(0, 6)

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => onNavigate('home')}>返回总览</Button>

      <Card title={<Space><ThunderboltOutlined style={{ color: '#faad14' }} />预算偏差全景分析</Space>}>
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={8}><Statistic title="累计偏差" value={(summary.totalActual - summary.totalPlanned) / 10000} precision={2} suffix="万元" valueStyle={{ color: '#cf1322' }} /></Col>
          <Col span={8}><Statistic title="偏差率" value={((summary.totalActual - summary.totalPlanned) / summary.totalPlanned * 100)} precision={2} suffix="%" valueStyle={{ color: '#faad14' }} /></Col>
          <Col span={8}><Statistic title="风险等级" value="中等" valueStyle={{ color: '#faad14' }} /></Col>
        </Row>
        <Paragraph type="secondary">Top 6 偏差科目分布（执行率排序）</Paragraph>
        {sorted.map(b => {
          const rate = +((b.actual / b.planned) * 100).toFixed(1)
          const color = rate > 115 ? '#cf1322' : rate > 105 ? '#faad14' : '#52c41a'
          return (
            <div key={b.key} style={{ marginBottom: 10 }}>
              <Space style={{ marginBottom: 2 }}>
                <Tag>{b.dept}</Tag>
                <Text>{b.category}</Text>
                <Text type="secondary">执行率 {rate}%</Text>
              </Space>
              <Progress percent={Math.min(rate, 150)} strokeColor={color} showInfo={false} />
            </div>
          )
        })}
      </Card>

      <Card title={<Space><RobotOutlined />AI 偏差归因对话</Space>}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <Spin tip="AI 分析中..." size="large" />
          </div>
        ) : (
          conversation.slice(0, chatIdx + 1).map((c, i) => (
            <ChatBubble key={i} role={c.role} text={c.text} active={i === chatIdx} />
          ))
        )}
      </Card>
    </Space>
  )
}
