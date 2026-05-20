import { List, Tag, Typography, Button, Empty } from 'antd'
import { FileTextOutlined, CloudUploadOutlined } from '@ant-design/icons'
import { mockDocuments, type MockDocument } from '@/mock/documents'

const { Text } = Typography

interface Props {
  selectedId?: string
  onSelect: (doc: MockDocument) => void
  disabled?: boolean
}

const typeColor: Record<string, string> = {
  请示: 'magenta',
  通知: 'blue',
  制度: 'gold',
  发文: 'geekblue'
}

export default function FileSelector({ selectedId, onSelect, disabled }: Props) {
  return (
    <div>
      <Button
        block
        type="dashed"
        icon={<CloudUploadOutlined />}
        style={{ marginBottom: 12, height: 64 }}
        disabled={disabled}
        onClick={() => {
          // simulate upload: pick a random un-selected doc
          const candidates = mockDocuments.filter((d) => d.id !== selectedId)
          const pick = candidates[Math.floor(Math.random() * candidates.length)]
          if (pick) onSelect(pick)
        }}
      >
        点击或拖拽文件到此处上传（模拟）
      </Button>

      <Text type="secondary" style={{ fontSize: 12 }}>近期待审核文件</Text>
      <List
        size="small"
        style={{ marginTop: 6 }}
        dataSource={mockDocuments}
        locale={{ emptyText: <Empty description="暂无文件" /> }}
        renderItem={(doc) => {
          const active = doc.id === selectedId
          return (
            <List.Item
              style={{
                cursor: disabled ? 'not-allowed' : 'pointer',
                padding: '10px 12px',
                background: active ? '#e6f4ff' : undefined,
                borderRadius: 6,
                marginBottom: 4,
                border: active ? '1px solid #91caff' : '1px solid transparent'
              }}
              onClick={() => !disabled && onSelect(doc)}
            >
              <List.Item.Meta
                avatar={<FileTextOutlined style={{ fontSize: 18, color: '#1677ff' }} />}
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Tag color={typeColor[doc.type]}>{doc.type}</Tag>
                    <Text strong ellipsis style={{ fontSize: 13 }}>{doc.title}</Text>
                  </div>
                }
                description={
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {doc.department} · {doc.date}
                  </Text>
                }
              />
            </List.Item>
          )
        }}
      />
    </div>
  )
}
