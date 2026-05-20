import { Table, Tag } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { CheckCircleFilled, CloseCircleFilled } from '@ant-design/icons'
import DiffViewer from './DiffViewer'

export interface MatrixCell {
  value: string
  source: string
}

export interface MatrixRow {
  key: string
  field: string
  contract: MatrixCell
  invoice: MatrixCell
  payment: MatrixCell
  bankFlow: MatrixCell
  acceptance: MatrixCell
  consistent: boolean
  diffField?: string
  diffLeft?: MatrixCell
  diffRight?: MatrixCell
  note?: string
}

function renderCell(cell: MatrixCell, consistent: boolean) {
  if (!cell.value || cell.value === '-') {
    return <span style={{ color: '#bfbfbf' }}>—</span>
  }
  return (
    <div>
      <div style={{ fontSize: 13 }}>
        {consistent ? (
          <CheckCircleFilled style={{ color: '#52c41a', marginRight: 4 }} />
        ) : (
          <CloseCircleFilled style={{ color: '#ff4d4f', marginRight: 4 }} />
        )}
        {cell.value}
      </div>
      <div style={{ color: '#8c8c8c', fontSize: 11 }}>{cell.source}</div>
    </div>
  )
}

interface Props {
  rows: MatrixRow[]
}

export default function ComparisonMatrix({ rows }: Props) {
  const columns: ColumnsType<MatrixRow> = [
    {
      title: '比对项',
      dataIndex: 'field',
      width: 140,
      render: (v: string, r) => (
        <span>
          <strong>{v}</strong>{' '}
          {r.consistent ? (
            <Tag color="green">一致</Tag>
          ) : (
            <Tag color="red">差异</Tag>
          )}
        </span>
      ),
    },
    {
      title: '合同条款',
      dataIndex: 'contract',
      render: (c: MatrixCell, r) => renderCell(c, r.consistent),
    },
    {
      title: '发票/凭证',
      dataIndex: 'invoice',
      render: (c: MatrixCell, r) => renderCell(c, r.consistent),
    },
    {
      title: '付款记录',
      dataIndex: 'payment',
      render: (c: MatrixCell, r) => renderCell(c, r.consistent),
    },
    {
      title: '银行流水',
      dataIndex: 'bankFlow',
      render: (c: MatrixCell, r) => renderCell(c, r.consistent),
    },
    {
      title: '验收记录',
      dataIndex: 'acceptance',
      render: (c: MatrixCell, r) => renderCell(c, r.consistent),
    },
  ]

  return (
    <Table<MatrixRow>
      columns={columns}
      dataSource={rows}
      pagination={false}
      size="middle"
      expandable={{
        expandedRowRender: (r) =>
          !r.consistent && r.diffLeft && r.diffRight ? (
            <DiffViewer
              field={r.diffField ?? r.field}
              left={r.diffLeft}
              right={r.diffRight}
              note={r.note}
            />
          ) : (
            <div style={{ color: '#52c41a' }}>该项各来源数据一致，无需进一步核查。</div>
          ),
        rowExpandable: () => true,
      }}
    />
  )
}
