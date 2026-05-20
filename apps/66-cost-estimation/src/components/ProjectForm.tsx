import { Form, Select, InputNumber, Input, Button, Upload, Space, Card } from 'antd'
import { UploadOutlined, RobotOutlined } from '@ant-design/icons'
import { projectTypes, locations } from '@/mock/projectTypes'

export interface ProjectFormValues {
  type: string
  scale: number
  location: string
  duration: number
  name: string
}

interface Props {
  onEstimate: (v: ProjectFormValues) => void
  loading?: boolean
}

export default function ProjectForm({ onEstimate, loading }: Props) {
  const [form] = Form.useForm<ProjectFormValues>()

  const initial: ProjectFormValues = {
    type: 'road',
    scale: 1.8,
    location: 'jiangsu',
    duration: 180,
    name: '新城北路（示范段）'
  }

  const handle = () => {
    form.validateFields().then((v) => onEstimate(v))
  }

  return (
    <Card title="项目参数" size="small">
      <Form form={form} layout="vertical" initialValues={initial}>
        <Space size={16} wrap style={{ width: '100%' }}>
          <Form.Item label="项目名称" name="name" style={{ width: 240 }} rules={[{ required: true }]}>
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item label="项目类型" name="type" style={{ width: 180 }}>
            <Select options={projectTypes.map((p) => ({ value: p.value, label: p.label }))} />
          </Form.Item>
          <Form.Item label="规模" name="scale" style={{ width: 140 }}>
            <InputNumber min={0.1} step={0.1} style={{ width: '100%' }} addonAfter="单位" />
          </Form.Item>
          <Form.Item label="建设地点" name="location" style={{ width: 160 }}>
            <Select options={locations.map((l) => ({ value: l.value, label: l.label }))} />
          </Form.Item>
          <Form.Item label="期望工期（天）" name="duration" style={{ width: 140 }}>
            <InputNumber min={30} step={10} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="设计图纸">
            <Upload beforeUpload={() => false} maxCount={3}>
              <Button icon={<UploadOutlined />}>上传图纸（占位）</Button>
            </Upload>
          </Form.Item>
        </Space>
        <div style={{ marginTop: 8 }}>
          <Button type="primary" size="large" icon={<RobotOutlined />} loading={loading} onClick={handle}>
            AI 智能测算
          </Button>
          <span style={{ marginLeft: 12, color: '#999', fontSize: 12 }}>
            基于 AI 图像识别 + 机器学习历史项目模型
          </span>
        </div>
      </Form>
    </Card>
  )
}
