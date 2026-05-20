import type { ReactNode } from 'react'
import { Layout, Typography, Space, Avatar, Tag } from 'antd'
import { SafetyCertificateOutlined, UserOutlined } from '@ant-design/icons'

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
          padding: '0 32px',
        }}
      >
        <Space size={12}>
          <SafetyCertificateOutlined style={{ fontSize: 24, color: '#1677ff' }} />
          <Title level={4} style={{ margin: 0 }}>施工图AI辅助技术审查</Title>
          <Tag color="blue">房建事业部 · 长睦指挥部</Tag>
        </Space>
        <Space>
          <Text type="secondary">v0.1.0 · Demo</Text>
          <Avatar icon={<UserOutlined />} />
          <Text>审图员</Text>
        </Space>
      </Header>
      <Content style={{ padding: '24px 32px' }}>{children}</Content>
      <Footer style={{ textAlign: 'center', background: 'transparent', color: '#8c8c8c' }}>
        长睦指挥部 · 施工图AI辅助技术审查平台 © 2026
      </Footer>
    </Layout>
  )
}
