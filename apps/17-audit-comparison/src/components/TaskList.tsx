import { Table, Tag, Button, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { EyeOutlined } from '@ant-design/icons'
import type { AuditTask, TaskStatus } from '@/mock/auditTasks'

const STATUS_META: Record<TaskStatus, { text: string; color: string }> = {
  pending: { text: '待比对', color: 'default' },
  running: { text: '比对中', color: 'processing' },
  done: { text: '已完成', color: 'success' },
  abnormal: { text: '存在异常', color: 'error' },
}

interface Props {
  data: AuditTask[]
  onView: (id: string) => void
}

export default function TaskList({ data, onView }: Props) {
  const columns: ColumnsType<AuditTask> = [
    { title: '任务编号', dataIndex: 'id', width: 130 },
    { title: '任务名称', dataIndex: 'name', ellipsis: true },
    { title: '所属项目', dataIndex: 'project', width: 180, ellipsis: true },
    {
      title: '合同金额',
      dataIndex: 'amount',
      width: 140,
      align: 'right',
      render: (v: number) => `￥${v.toLocaleString()}`,
    },
    {
      title: '比对类型',
      dataIndex: 'type',
      width: 130,
      render: (v: string) => <Tag color="blue">{v}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (s: TaskStatus) => <Tag color={STATUS_META[s].color}>{STATUS_META[s].text}</Tag>,
    },
    {
      title: '异常数',
      dataIndex: 'abnormalCount',
      width: 90,
      align: 'center',
      render: (n: number) =>
        n > 0 ? <Tag color="red">{n}</Tag> : <Tag color="green">0</Tag>,
    },
    { title: '负责人', dataIndex: 'owner', width: 90 },
    {
      title: '操作',
      key: 'op',
      width: 110,
      fixed: 'right',
      render: (_, r) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onView(r.id)}>
            查看详情
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <Table<AuditTask>
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 8, showSizeChanger: false }}
      scroll={{ x: 1200 }}
      size="middle"
    />
  )
}
