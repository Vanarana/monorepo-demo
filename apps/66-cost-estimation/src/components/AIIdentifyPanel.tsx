import { Card, Table, Tag } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import type { ComponentItem } from '@/mock/components'

interface Props {
  components: ComponentItem[]
}

const categoryColor: Record<string, string> = {
  路面: 'blue', 基层: 'cyan', 垫层: 'geekblue', 附属: 'purple',
  人行道: 'magenta', 排水: 'volcano', 交安: 'orange', 照明: 'gold',
  管材: 'blue', 土方: 'lime', 试验: 'green', 设备: 'red',
  上部: 'blue', 下部: 'purple', 基础: 'volcano'
}

export default function AIIdentifyPanel({ components }: Props) {
  const cols: ColumnsType<ComponentItem> = [
    {
      title: '构件名称',
      dataIndex: 'name',
      width: 180
    },
    {
      title: '分类',
      dataIndex: 'category',
      width: 90,
      render: (v) => <Tag color={categoryColor[v] || 'default'}>{v}</Tag>
    },
    { title: '规格', dataIndex: 'spec', width: 200 },
    { title: '单位', dataIndex: 'unit', width: 70, align: 'center' },
    {
      title: '数量',
      dataIndex: 'qty',
      width: 100,
      align: 'right',
      render: (v: number) => v.toLocaleString('zh-CN')
    },
    {
      title: '单价(元)',
      dataIndex: 'price',
      width: 100,
      align: 'right',
      render: (v: number) => v.toLocaleString('zh-CN')
    },
    {
      title: '小计(元)',
      width: 130,
      align: 'right',
      render: (_, r) => (
        <strong style={{ color: '#1677ff' }}>
          {(r.qty * r.price).toLocaleString('zh-CN')}
        </strong>
      )
    }
  ]

  const total = components.reduce((s, c) => s + c.qty * c.price, 0)

  return (
    <Card
      title="🔍 AI 图纸识别 - 构件清单"
      size="small"
      extra={<span style={{ color: '#52c41a' }}>识别准确率 96.8%</span>}
    >
      <Table
        size="small"
        columns={cols}
        dataSource={components}
        pagination={false}
        scroll={{ y: 360 }}
        summary={() => (
          <Table.Summary fixed>
            <Table.Summary.Row>
              <Table.Summary.Cell index={0} colSpan={6} align="right">
                <strong>构件清单合计</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={1} align="right">
                <strong style={{ color: '#cf1322' }}>
                  {total.toLocaleString('zh-CN')} 元
                </strong>
              </Table.Summary.Cell>
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
    </Card>
  )
}
