import { Layout, Typography, Tag, Space } from 'antd'
import { AuditOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

const { Header, Content, Footer } = Layout
const { Title, Text } = Typography

interface Props {
  children: ReactNode
}

export default function AppLayout({ children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      <Header
        style={{
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <Space size={12}>
          <AuditOutlined style={{ fontSize: 22, color: '#1677ff' }} />
          <Title level={4} style={{ margin: 0 }}>
            审计过程关键数据信息比对
          </Title>
          <Tag color="blue">风控审计部</Tag>
        </Space>
        <Text type="secondary">AI 辅助审计 · v1.0</Text>
      </Header>
      <Content style={{ padding: 24 }}>{children}</Content>
      <Footer style={{ textAlign: 'center', background: 'transparent' }}>
        <Text type="secondary">
          AI 比对结果仅供审计辅助参考，最终结论以人工复核为准。
        </Text>
      </Footer>
    </Layout>
  )
}
