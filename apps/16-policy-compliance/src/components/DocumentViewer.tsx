import { Card, Descriptions, Tag, Typography, Empty } from 'antd'
import type { MockDocument } from '@/mock/documents'
import type { Risk } from '@/mock/risks'

const { Title, Paragraph } = Typography

interface Props {
  doc?: MockDocument
  risks: Risk[]
  highlightMarkId?: string
  onLineClick?: (mark: string) => void
}

const levelMarkStyle: Record<string, React.CSSProperties> = {
  high: { background: '#fff1f0', borderLeft: '3px solid #ff4d4f', color: '#a8071a' },
  mid: { background: '#fffbe6', borderLeft: '3px solid #faad14', color: '#874d00' },
  low: { background: '#e6f4ff', borderLeft: '3px solid #1677ff', color: '#003a8c' }
}

const levelText: Record<string, string> = { high: '高', mid: '中', low: '低' }

export default function DocumentViewer({ doc, risks, highlightMarkId, onLineClick }: Props) {
  if (!doc) {
    return (
      <Card style={{ height: '100%' }} bodyStyle={{ height: '100%' }}>
        <Empty description="请选择左侧文件开始审核" />
      </Card>
    )
  }

  const riskByMark = new Map(risks.map((r) => [r.mark, r]))

  return (
    <Card
      size="small"
      title={<span style={{ fontWeight: 600 }}>{doc.title}</span>}
      style={{ height: '100%' }}
      bodyStyle={{ height: 'calc(100% - 46px)', overflow: 'auto' }}
    >
      <Descriptions size="small" column={3} style={{ marginBottom: 12 }}>
        <Descriptions.Item label="编号">{doc.id}</Descriptions.Item>
        <Descriptions.Item label="类型"><Tag>{doc.type}</Tag></Descriptions.Item>
        <Descriptions.Item label="拟稿部门">{doc.department}</Descriptions.Item>
        <Descriptions.Item label="拟稿人">{doc.author}</Descriptions.Item>
        <Descriptions.Item label="日期">{doc.date}</Descriptions.Item>
        <Descriptions.Item label="摘要" span={3}>{doc.summary}</Descriptions.Item>
      </Descriptions>

      <Title level={5} style={{ marginTop: 0 }}>正文</Title>
      <div style={{ lineHeight: 2 }}>
        {doc.lines.map((line) => {
          const risk = line.mark ? riskByMark.get(line.mark) : undefined
          const active = highlightMarkId && line.mark === highlightMarkId
          if (risk) {
            const baseStyle = levelMarkStyle[risk.level] || {}
            return (
              <Paragraph
                key={line.no}
                style={{
                  ...baseStyle,
                  padding: '6px 10px',
                  borderRadius: 4,
                  marginBottom: 6,
                  cursor: 'pointer',
                  outline: active ? '2px solid #1677ff' : 'none'
                }}
                onClick={() => onLineClick?.(risk.mark)}
              >
                <Tag color={risk.level === 'high' ? 'red' : risk.level === 'mid' ? 'orange' : 'blue'}>
                  {levelText[risk.level]}风险 · {risk.type}
                </Tag>
                <span style={{ marginLeft: 4, color: '#999', fontSize: 12 }}>第 {line.no} 行</span>
                <div style={{ marginTop: 4, color: '#000' }}>
                  <mark style={{ background: 'transparent', color: 'inherit', fontWeight: 500 }}>{line.text}</mark>
                </div>
              </Paragraph>
            )
          }
          return (
            <Paragraph key={line.no} style={{ marginBottom: 4, color: '#333' }}>
              <span style={{ color: '#bbb', marginRight: 8 }}>{String(line.no).padStart(2, '0')}</span>
              {line.text}
            </Paragraph>
          )
        })}
      </div>
    </Card>
  )
}
