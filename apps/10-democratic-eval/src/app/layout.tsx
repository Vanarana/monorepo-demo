import { Layout, Menu, Typography, Tag } from 'antd'
import { DashboardOutlined, BarChartOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

const { Header, Content, Footer } = Layout
const { Title } = Typography

export type ViewKey = 'overview' | 'detail'

interface Props {
  current: ViewKey
  onChange: (k: ViewKey) => void
  children: ReactNode
}

export default function AppLayout({ current, onChange, children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '0 24px',
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          民主测评分析
        </Title>
        <Tag color="blue">人力资源部</Tag>
        <Menu
          mode="horizontal"
          selectedKeys={[current]}
          style={{ flex: 1, borderBottom: 'none' }}
          onClick={(e) => onChange(e.key as ViewKey)}
          items={[
            { key: 'overview', icon: <DashboardOutlined />, label: '测评统计总览' },
            { key: 'detail', icon: <BarChartOutlined />, label: '部门深化分析' },
          ]}
        />
      </Header>
      <Content style={{ padding: 24, background: '#f5f5f5' }}>{children}</Content>
      <Footer style={{ textAlign: 'center', color: '#999' }}>
        民主测评统计分析 · 数据基于匿名问卷统计，仅供管理参考
      </Footer>
    </Layout>
  )
}
