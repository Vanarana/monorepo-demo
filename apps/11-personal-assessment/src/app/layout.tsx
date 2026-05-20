import { Layout, Typography, Space, Tag } from 'antd'
import { SolutionOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

const { Header, Content, Footer } = Layout
const { Title, Text } = Typography

interface Props {
  children: ReactNode
  breadcrumb?: ReactNode
}

export default function AppLayout({ children, breadcrumb }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', borderBottom: '1px solid #f0f0f0', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Space>
          <SolutionOutlined style={{ fontSize: 22, color: '#1677ff' }} />
          <Title level={4} style={{ margin: 0 }}>个人考核</Title>
          <Tag color="blue">人力资源部</Tag>
        </Space>
        <Text type="secondary">AI 驱动 · 多维度考核分析平台</Text>
      </Header>
      <Content style={{ padding: 24, maxWidth: 1400, width: '100%', margin: '0 auto' }}>
        {breadcrumb}
        {children}
      </Content>
      <Footer style={{ textAlign: 'center', color: '#999' }}>
        © 2026 HR Analytics · Demo Only
      </Footer>
    </Layout>
  )
}
