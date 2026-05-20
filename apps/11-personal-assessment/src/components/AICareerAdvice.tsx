import { Card, Spin, Typography } from 'antd'
import { RobotOutlined, LoadingOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'
import { useTypewriter } from '@/lib/typewriter'

const { Paragraph } = Typography

interface Props {
  title: string
  icon?: ReactNode
  text: string
  loading: boolean
}

export default function AICareerAdvice({ title, icon, text, loading }: Props) {
  const { output, done } = useTypewriter({ text, enabled: !loading })

  return (
    <Card
      title={
        <span>
          {icon ?? <RobotOutlined style={{ color: '#1677ff', marginRight: 8 }} />}
          {title}
        </span>
      }
      extra={!loading && !done ? <Spin indicator={<LoadingOutlined spin />} size="small" /> : null}
      styles={{ body: { background: '#fafbff', minHeight: 220 } }}
    >
      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <Spin tip="AI 正在分析考核数据..." size="large">
            <div style={{ minHeight: 80 }} />
          </Spin>
        </div>
      ) : (
        <Paragraph style={{ whiteSpace: 'pre-wrap', marginBottom: 0, fontSize: 14, lineHeight: 1.8 }}>
          {output}
          {!done && <span style={{ opacity: 0.5 }}>▍</span>}
        </Paragraph>
      )}
    </Card>
  )
}
