import { ReactNode } from 'react'
import { Layout, Menu, Typography } from 'antd'
import { CalculatorOutlined, HistoryOutlined, ThunderboltFilled } from '@ant-design/icons'

const { Header, Content } = Layout
const { Title } = Typography

interface Props {
  view: 'workbench' | 'history'
  onChange: (v: 'workbench' | 'history') => void
  children: ReactNode
}

export default function AppLayout({ view, onChange, children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: 'linear-gradient(90deg, #001529 0%, #003a8c 100%)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px'
        }}
      >
        <ThunderboltFilled style={{ fontSize: 22, color: '#faad14', marginRight: 10 }} />
        <Title level={4} style={{ color: '#fff', margin: 0, marginRight: 32 }}>
          智能测算 · 市政公用造价 AI 平台
        </Title>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[view]}
          onClick={(e) => onChange(e.key as 'workbench' | 'history')}
          style={{ background: 'transparent', flex: 1, borderBottom: 'none' }}
          items={[
            { key: 'workbench', icon: <CalculatorOutlined />, label: '测算工作台' },
            { key: 'history', icon: <HistoryOutlined />, label: '历史项目对比' }
          ]}
        />
        <span style={{ color: '#fff9', fontSize: 12 }}>从经验估算 → 智能测算</span>
      </Header>
      <Content style={{ padding: 16, background: '#f0f2f5' }}>{children}</Content>
    </Layout>
  )
}
