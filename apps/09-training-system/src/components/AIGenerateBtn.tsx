import { Button } from 'antd'
import { ThunderboltOutlined } from '@ant-design/icons'

interface Props {
  loading: boolean
  onClick: () => void
  children?: React.ReactNode
}

export default function AIGenerateBtn({ loading, onClick, children }: Props) {
  return (
    <Button type="primary" size="large" icon={<ThunderboltOutlined />} loading={loading} onClick={onClick}>
      {children ?? 'AI 培训需求识别'}
    </Button>
  )
}
