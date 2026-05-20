import { Layout, Menu, Typography, Avatar, Space, Tag } from 'antd'
import { FundProjectionScreenOutlined, FileSearchOutlined, UserOutlined, BankOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

const { Header, Sider, Content } = Layout
const { Title } = Typography

export type ViewKey = 'home' | 'review'

interface Props {
  view: ViewKey
  onNavigate: (key: ViewKey) => void
  children: ReactNode
}

export default function AppLayout({ view, onNavigate, children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={220} style={{ background: '#001529' }}>
        <div style={{ padding: '20px 16px', color: '#fff', display: 'flex', alignItems: 'center', gap: 10 }}>
          <BankOutlined style={{ fontSize: 22, color: '#1677ff' }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>智慧预算</div>
            <div style={{ fontSize: 11, color: '#8c8c8c' }}>Budget AI Suite</div>
          </div>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[view]}
          onClick={(e) => onNavigate(e.key as ViewKey)}
          items={[
            { key: 'home', icon: <FundProjectionScreenOutlined />, label: '编制工作台' },
            { key: 'review', icon: <FileSearchOutlined />, label: '草案审阅' }
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0' }}>
          <Title level={4} style={{ margin: 0 }}>
            全面预算编制 <Tag color="blue" style={{ marginLeft: 8 }}>AI 辅助</Tag>
          </Title>
          <Space>
            <span style={{ color: '#666' }}>财务管理部</span>
            <Avatar style={{ background: '#1677ff' }} icon={<UserOutlined />} />
          </Space>
        </Header>
        <Content style={{ padding: 24, background: '#f5f7fa' }}>{children}</Content>
      </Layout>
    </Layout>
  )
}
