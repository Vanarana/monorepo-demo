import { Layout, Menu, Typography, Avatar, Space, Tag } from 'antd'
import {
  SafetyCertificateOutlined,
  AuditOutlined,
  HistoryOutlined,
  UserOutlined
} from '@ant-design/icons'
import type { ReactNode } from 'react'

const { Header, Sider, Content } = Layout
const { Title, Text } = Typography

export type RouteKey = 'workbench' | 'history'

interface Props {
  current: RouteKey
  onNavigate: (k: RouteKey) => void
  children: ReactNode
}

export default function AppLayout({ current, onNavigate, children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: '#001529',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px'
        }}
      >
        <Space size={12}>
          <SafetyCertificateOutlined style={{ color: '#1677ff', fontSize: 22 }} />
          <Title level={4} style={{ color: '#fff', margin: 0 }}>制度合规审核</Title>
          <Tag color="blue" style={{ marginLeft: 8 }}>风控审计部</Tag>
        </Space>
        <Space size={10}>
          <Text style={{ color: 'rgba(255,255,255,0.7)' }}>AI 合规助手 v1.2</Text>
          <Avatar style={{ background: '#1677ff' }} icon={<UserOutlined />} />
          <Text style={{ color: '#fff' }}>孙岚</Text>
        </Space>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: '#fff' }}>
          <Menu
            mode="inline"
            selectedKeys={[current]}
            style={{ height: '100%', borderRight: 0, paddingTop: 12 }}
            onClick={(e) => onNavigate(e.key as RouteKey)}
            items={[
              { key: 'workbench', icon: <AuditOutlined />, label: '审核工作台' },
              { key: 'history', icon: <HistoryOutlined />, label: '历史审核记录' }
            ]}
          />
        </Sider>
        <Layout style={{ padding: 16 }}>
          <Content
            style={{
              background: '#f5f7fa',
              padding: 16,
              borderRadius: 8,
              minHeight: 0,
              overflow: 'auto'
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}
