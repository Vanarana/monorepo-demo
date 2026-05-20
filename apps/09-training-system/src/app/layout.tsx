import { Layout, Menu, Typography, Avatar, Space } from 'antd'
import {
  BarChartOutlined,
  PartitionOutlined,
  RocketOutlined,
  UserOutlined
} from '@ant-design/icons'

const { Sider, Header, Content } = Layout
const { Title, Text } = Typography

export type ViewKey = 'home' | 'curriculum'

interface Props {
  current: ViewKey
  onChange: (k: ViewKey) => void
  children: React.ReactNode
}

export default function AppLayout({ current, onChange, children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={220} style={{ background: '#001529' }}>
        <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <RocketOutlined style={{ color: '#1677ff', fontSize: 22 }} />
          <div>
            <div style={{ color: '#fff', fontWeight: 600 }}>培训体系构建</div>
            <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>人力资源部</Text>
          </div>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[current]}
          onClick={(e) => onChange(e.key as ViewKey)}
          items={[
            { key: 'home', icon: <BarChartOutlined />, label: '培训需求分析' },
            { key: 'curriculum', icon: <PartitionOutlined />, label: 'AI 课程体系' }
          ]}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            background: '#fff',
            borderBottom: '1px solid #f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px'
          }}
        >
          <Title level={4} style={{ margin: 0 }}>
            {current === 'home' ? '培训需求分析' : 'AI 生成的课程体系'}
          </Title>
          <Space>
            <Text type="secondary">HR · 培训管理员</Text>
            <Avatar icon={<UserOutlined />} />
          </Space>
        </Header>
        <Content style={{ padding: 24, background: '#f5f7fa' }}>{children}</Content>
      </Layout>
    </Layout>
  )
}
