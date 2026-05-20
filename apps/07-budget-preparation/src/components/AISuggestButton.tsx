import { Button, Tooltip } from 'antd'
import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { useState } from 'react'

interface Props {
  onSuggest: () => Promise<void> | void
}

export default function AISuggestButton({ onSuggest }: Props) {
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    // 模拟 AI 计算 1.5s
    await new Promise((r) => setTimeout(r, 1500))
    await onSuggest()
    setLoading(false)
  }

  return (
    <Tooltip title="基于历史数据与公司战略，AI 自动推荐预算金额">
      <Button
        type="primary"
        icon={loading ? <ThunderboltOutlined /> : <RobotOutlined />}
        loading={loading}
        onClick={handleClick}
        size="large"
      >
        {loading ? 'AI 思考中...' : '🤖 AI 一键推荐'}
      </Button>
    </Tooltip>
  )
}
