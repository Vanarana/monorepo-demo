import { Form, Input, InputNumber, Select, Button, Space, Row, Col, Card, message } from 'antd'
import { PlusOutlined, DeleteOutlined, FileDoneOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import AISuggestButton from './AISuggestButton'
import { departments, expenseCategories } from '@/mock/departments'
import { generateAISuggestions } from '@/mock/aiSuggestions'

export interface BudgetRow {
  department?: string
  category?: string
  lastYearActual?: number
  thisYearBudget?: number
  yoy?: number
  remark?: string
}

interface Props {
  onSubmit: (rows: BudgetRow[]) => void
}

const defaultRows: BudgetRow[] = [
  { department: '财务管理部', category: '人员薪酬' },
  { department: '财务管理部', category: '办公费用' },
  { department: '财务管理部', category: '差旅交通' },
  { department: '财务管理部', category: '业务招待' },
  { department: '财务管理部', category: '培训费用' },
  { department: '财务管理部', category: '咨询服务' }
]

export default function BudgetForm({ onSubmit }: Props) {
  const [form] = Form.useForm<{ rows: BudgetRow[] }>()
  const [highlighted, setHighlighted] = useState<number[]>([])

  useEffect(() => {
    form.setFieldsValue({ rows: defaultRows })
  }, [form])

  const handleAISuggest = async () => {
    const current = form.getFieldValue('rows') as BudgetRow[]
    const suggestions = generateAISuggestions(current)
    form.setFieldsValue({ rows: suggestions })
    setHighlighted(suggestions.map((_, i) => i))
    message.success('AI 已根据历史数据完成推荐填充')
    setTimeout(() => setHighlighted([]), 1800)
  }

  const handleFinish = (values: { rows: BudgetRow[] }) => {
    const filled = (values.rows ?? []).filter((r) => r.department && r.category && r.thisYearBudget)
    if (filled.length === 0) {
      message.warning('请至少完整填写一行预算项')
      return
    }
    onSubmit(filled)
  }

  return (
    <Card
      title={<span style={{ fontSize: 18, fontWeight: 600 }}>预算编制工作台 · 财务管理部 2026 年度</span>}
      extra={<AISuggestButton onSuggest={handleAISuggest} />}
      styles={{ body: { padding: 20 } }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        onValuesChange={(_, all) => {
          const rows = all.rows ?? []
          rows.forEach((r: BudgetRow, idx: number) => {
            if (r?.lastYearActual && r?.thisYearBudget) {
              const yoy = Number((((r.thisYearBudget - r.lastYearActual) / r.lastYearActual) * 100).toFixed(2))
              const cur = form.getFieldValue(['rows', idx, 'yoy'])
              if (cur !== yoy) form.setFields([{ name: ['rows', idx, 'yoy'], value: yoy }])
            }
          })
        }}
      >
        <Form.List name="rows">
          {(fields, { add, remove }) => (
            <>
              <Row gutter={8} style={{ marginBottom: 8, fontWeight: 600, color: '#555' }}>
                <Col span={4}>部门</Col>
                <Col span={4}>费用类别</Col>
                <Col span={3}>上年实际(万)</Col>
                <Col span={3}>今年预算(万)</Col>
                <Col span={3}>同比 %</Col>
                <Col span={5}>备注</Col>
                <Col span={2}>操作</Col>
              </Row>
              {fields.map((field) => {
                const isHi = highlighted.includes(field.name)
                return (
                  <Row
                    key={field.key}
                    gutter={8}
                    style={{
                      marginBottom: 8,
                      padding: '6px 4px',
                      borderRadius: 6,
                      background: isHi ? '#fffbe6' : 'transparent',
                      transition: 'background 0.6s ease',
                      animation: isHi ? 'flash 1.2s ease' : undefined
                    }}
                  >
                    <Col span={4}>
                      <Form.Item name={[field.name, 'department']} noStyle>
                        <Select placeholder="选择部门" options={departments.map((d) => ({ label: d.name, value: d.name }))} />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item name={[field.name, 'category']} noStyle>
                        <Select placeholder="选择类别" options={expenseCategories.map((c) => ({ label: c, value: c }))} />
                      </Form.Item>
                    </Col>
                    <Col span={3}>
                      <Form.Item name={[field.name, 'lastYearActual']} noStyle>
                        <InputNumber style={{ width: '100%' }} min={0} placeholder="0" />
                      </Form.Item>
                    </Col>
                    <Col span={3}>
                      <Form.Item name={[field.name, 'thisYearBudget']} noStyle>
                        <InputNumber style={{ width: '100%' }} min={0} placeholder="0" />
                      </Form.Item>
                    </Col>
                    <Col span={3}>
                      <Form.Item name={[field.name, 'yoy']} noStyle>
                        <InputNumber style={{ width: '100%' }} disabled suffix="%" />
                      </Form.Item>
                    </Col>
                    <Col span={5}>
                      <Form.Item name={[field.name, 'remark']} noStyle>
                        <Input placeholder="备注说明" />
                      </Form.Item>
                    </Col>
                    <Col span={2}>
                      <Button type="text" danger icon={<DeleteOutlined />} onClick={() => remove(field.name)} />
                    </Col>
                  </Row>
                )
              })}
              <Button type="dashed" icon={<PlusOutlined />} block onClick={() => add({})} style={{ marginTop: 8 }}>
                添加预算项
              </Button>
            </>
          )}
        </Form.List>

        <Space style={{ marginTop: 24, justifyContent: 'flex-end', width: '100%' }}>
          <Button onClick={() => form.resetFields()}>重置</Button>
          <Button type="primary" htmlType="submit" icon={<FileDoneOutlined />} size="large">
            生成草案
          </Button>
        </Space>
      </Form>

      <style>{`
        @keyframes flash {
          0% { background: #fff1b8; }
          50% { background: #fffbe6; }
          100% { background: transparent; }
        }
      `}</style>
    </Card>
  )
}
