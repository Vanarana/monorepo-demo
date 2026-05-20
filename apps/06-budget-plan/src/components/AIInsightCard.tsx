import { Card, Tag, Space, Spin } from 'antd'
import { BulbOutlined, WarningOutlined, AlertOutlined, InfoCircleOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { insights, type Insight } from '@/mock/insights'
import { useTypewriter } from '@/lib/typewriter'

const levelMeta: Record<Insight['level'], { color: string; icon: React.ReactNode; label: string }> = {
  info: { color: 'blue', icon: <InfoCircleOutlined />, label: '提示' },
  warning: { color: 'orange', icon: <WarningOutlined />, label: '预警' },
  danger: { color: 'red', icon: <AlertOutlined />, label: '严重' }
}

function InsightLine({ insight, active }: { insight: Insight; active: boolean }) {
  const { text, done } = useTypewriter(insight.content, 22, active)
  const m = levelMeta[insight.level]
  return (
    <div style={{ marginBottom: 16 }}>
      <Space style={{ marginBottom: 4 }}>
        <Tag color={m.color} icon={m.icon}>{m.label}</Tag>
        <strong>{insight.title}</strong>
      </Space>
      <div style={{ color: '#555', lineHeight: 1.7, paddingLeft: 4 }}>
        {text}
        {!done && active && <span style={{ opacity: 0.5 }}>▌</span>}
      </div>
    </div>
  )
}

export default function AIInsightCard() {
  const [loading, setLoading] = useState(true)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1500)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (loading) return
    if (activeIdx >= insights.length - 1) return
    const totalChars = insights[activeIdx].content.length
    const t = window.setTimeout(() => setActiveIdx(i => i + 1), totalChars * 22 + 300)
    return () => window.clearTimeout(t)
  }, [activeIdx, loading])

  return (
    <Card
      title={<Space><BulbOutlined style={{ color: '#faad14' }} />AI 智能分析</Space>}
      extra={<Tag color="gold">Powered by AI</Tag>}
    >
      {loading ? (
        <div style={{ textAlign: 'center', padding: '32px 0' }}>
          <Spin tip="AI 分析中..." />
        </div>
      ) : (
        insights.map((ins, i) => (
          <InsightLine key={i} insight={ins} active={i <= activeIdx} />
        ))
      )}
    </Card>
  )
}
