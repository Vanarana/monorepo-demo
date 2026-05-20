import { Card, Tag, Typography } from 'antd'
import { BulbOutlined } from '@ant-design/icons'
import { useTypewriter } from '@/lib/typewriter'
import type { TrainingNeed } from '@/mock/needs'

const { Text, Paragraph } = Typography

const priorityColor: Record<TrainingNeed['priority'], string> = {
  高: 'red',
  中: 'orange',
  低: 'blue'
}

interface Props {
  need: TrainingNeed
  index: number
  animate: boolean
}

export default function NeedsAnalysisCard({ need, index, animate }: Props) {
  // 每条卡片错峰打字，制造逐条生成的效果
  const { display } = useTypewriter(animate ? need.detail : '', 20)
  const text = animate ? display : need.detail

  return (
    <Card
      size="small"
      style={{ animationDelay: `${index * 120}ms` }}
      title={
        <span>
          <BulbOutlined style={{ color: '#faad14', marginRight: 8 }} />
          <Text strong>{need.title}</Text>
        </span>
      }
      extra={
        <span>
          <Tag color="geekblue">{need.tag}</Tag>
          <Tag color={priorityColor[need.priority]}>{need.priority}优先级</Tag>
        </span>
      }
    >
      <Paragraph style={{ margin: 0, minHeight: 48 }}>{text}</Paragraph>
    </Card>
  )
}
