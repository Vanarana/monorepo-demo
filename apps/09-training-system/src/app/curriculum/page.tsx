import { useMemo, useState } from 'react'
import { Card, Col, Descriptions, Empty, Row, Space, Tag, Typography, Alert } from 'antd'
import { RobotOutlined } from '@ant-design/icons'
import CurriculumTree from '@/components/CurriculumTree'
import { courseDetails, curriculumTree } from '@/mock/curriculum'
import { useTypewriter } from '@/lib/typewriter'

const { Title, Paragraph } = Typography

export default function CurriculumPage() {
  const [selected, setSelected] = useState<string>('t-2-2')
  const detail = useMemo(() => courseDetails[selected], [selected])
  const { display, done } = useTypewriter(detail?.objective ?? '', 22)

  return (
    <Row gutter={16}>
      <Col span={10}>
        <Card
          title="AI 生成的课程体系"
          extra={<Tag icon={<RobotOutlined />} color="blue">4 大方向 · 15 门课</Tag>}
          style={{ minHeight: 560 }}
        >
          <CurriculumTree data={curriculumTree} selectedKey={selected} onSelect={setSelected} />
        </Card>
      </Col>
      <Col span={14}>
        <Card title="课程详情" style={{ minHeight: 560 }}>
          {detail ? (
            <Space direction="vertical" size={16} style={{ width: '100%' }}>
              <Title level={4} style={{ margin: 0 }}>{detail.title}</Title>
              <Descriptions column={2} size="small" bordered>
                <Descriptions.Item label="时长">{detail.duration}</Descriptions.Item>
                <Descriptions.Item label="目标人群">{detail.audience}</Descriptions.Item>
                <Descriptions.Item label="授课形式" span={2}>{detail.format}</Descriptions.Item>
              </Descriptions>
              <Alert
                type="info"
                showIcon
                icon={<RobotOutlined />}
                message="AI 生成的学习目标"
                description={
                  <Paragraph style={{ margin: 0, minHeight: 60 }}>
                    {display}
                    {!done && <span style={{ opacity: 0.4 }}>▌</span>}
                  </Paragraph>
                }
              />
            </Space>
          ) : (
            <Empty description="请在左侧选择一门课程" />
          )}
        </Card>
      </Col>
    </Row>
  )
}
