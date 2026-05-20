import { Card, Space, Tag, Typography } from 'antd'
import { RobotOutlined, InfoCircleOutlined } from '@ant-design/icons'
import { useTypewriter } from '@/lib/typewriter'

const { Paragraph, Text } = Typography

interface Props {
  title?: string
  lines: string[]
  hint?: string
}

export default function AIAnalysisCard({
  title = 'AI 深化分析',
  lines,
  hint = '本结果基于匿名问卷统计生成，仅反映群体维度趋势，不构成对个人的评价。',
}: Props) {
  const { output, done } = useTypewriter(lines)
  return (
    <Card
      size="small"
      title={
        <Space>
          <RobotOutlined style={{ color: '#1677ff' }} />
          <span>{title}</span>
          <Tag color={done ? 'green' : 'processing'}>{done ? '已完成' : '生成中'}</Tag>
        </Space>
      }
      extra={
        <Text type="secondary" style={{ fontSize: 12 }}>
          <InfoCircleOutlined /> 统计性分析 · 措辞中性
        </Text>
      }
    >
      {output.map((line, idx) => (
        <Paragraph key={idx} style={{ marginBottom: 8 }}>
          <Text>• {line}</Text>
          {!done && idx === output.length - 1 && (
            <span style={{ marginLeft: 2, opacity: 0.6 }}>▍</span>
          )}
        </Paragraph>
      ))}
      <Paragraph type="secondary" style={{ fontSize: 12, marginTop: 12, marginBottom: 0 }}>
        {hint}
      </Paragraph>
    </Card>
  )
}
