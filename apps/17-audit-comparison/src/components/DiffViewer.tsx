import { Row, Col, Typography } from 'antd'

const { Text } = Typography

interface Props {
  field: string
  left: { source: string; value: string }
  right: { source: string; value: string }
  note?: string
}

export default function DiffViewer({ field, left, right, note }: Props) {
  return (
    <div
      style={{
        background: '#fff1f0',
        border: '1px solid #ffa39e',
        borderRadius: 6,
        padding: 12,
        margin: '8px 0',
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <Text strong>差异字段：</Text>
        <Text code>{field}</Text>
      </div>
      <Row gutter={12}>
        <Col span={12}>
          <div
            style={{
              background: '#fff',
              padding: 10,
              border: '1px dashed #d9d9d9',
              borderRadius: 4,
              minHeight: 60,
            }}
          >
            <div style={{ color: '#8c8c8c', fontSize: 12, marginBottom: 4 }}>
              {left.source}
            </div>
            <Text delete>{left.value}</Text>
          </div>
        </Col>
        <Col span={12}>
          <div
            style={{
              background: '#fff',
              padding: 10,
              border: '1px dashed #ffa39e',
              borderRadius: 4,
              minHeight: 60,
            }}
          >
            <div style={{ color: '#cf1322', fontSize: 12, marginBottom: 4 }}>
              {right.source}
            </div>
            <Text strong style={{ color: '#cf1322' }}>
              {right.value}
            </Text>
          </div>
        </Col>
      </Row>
      {note && (
        <div style={{ marginTop: 8, color: '#cf1322', fontSize: 12 }}>说明：{note}</div>
      )}
    </div>
  )
}
