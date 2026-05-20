import { Layout, Menu, Typography, Avatar, Space } from 'antd'
import { DashboardOutlined, RobotOutlined, UserOutlined, FundOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

const { Header, Sider, Content } = Layout
const { Title } = Typography

export type ViewKey = 'home' | 'analysis'

interface Props {
  current: ViewKey
  onNavigate: (k: ViewKey) => void
  children: ReactNode
}

export default function AppLayout({ current, onNavigate, children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="light" width={220} style={{ borderRight: '1px solid #f0f0f0' }}>
        <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FundOutlined style={{ fontSize: 24, color: '#1677ff' }} />
          <Title level={5} style={{ margin: 0 }}>预算计划管理</Title>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[current]}
          onClick={e => onNavigate(e.key as ViewKey)}
          items={[
            { key: 'home', icon: <DashboardOutlined />, label: '预算总览' },
            { key: 'analysis', icon: <RobotOutlined />, label: 'AI 分析详情' }
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
          <Space>
            <Typography.Text type="secondary">财务管理部</Typography.Text>
            <Typography.Text strong>· 2026 年度预算执行</Typography.Text>
          </Space>
          <Space>
            <Avatar icon={<UserOutlined />} />
            <span>财务专员</span>
          </Space>
        </Header>
        <Content style={{ padding: 24, background: '#f5f7fa' }}>{children}</Content>
      </Layout>
    </Layout>
  )
}
