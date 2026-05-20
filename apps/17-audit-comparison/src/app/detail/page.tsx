import { Button, Card, Descriptions, Space, Spin, Tag, Alert, Typography } from 'antd'
import { ArrowLeftOutlined, RobotOutlined, ReloadOutlined } from '@ant-design/icons'
import { useEffect, useMemo, useState } from 'react'
import ComparisonMatrix, { type MatrixRow } from '@/components/ComparisonMatrix'
import AIExtractCard from '@/components/AIExtractCard'
import { getTaskById } from '@/mock/auditTasks'
import { getContract } from '@/mock/contracts'
import { getPaymentsByContract } from '@/mock/payments'
import { getInvoicesByContract } from '@/mock/invoices'
import { useTypewriter } from '@/lib/typewriter'

const { Text, Paragraph } = Typography

interface Props {
  taskId: string
  onBack: () => void
}

function buildMatrix(contractId: string): MatrixRow[] {
  const contract = getContract(contractId)
  const pays = getPaymentsByContract(contractId)
  const invs = getInvoicesByContract(contractId)

  // 验收款阶段比对（HT-2026-0301）发现差异；其它阶段一致
  const paidPhase = pays.find((p) => p.phase.includes('验收')) ?? pays[0]
  const invPhase = invs.find((i) => i.phase === paidPhase.phase) ?? invs[0]

  const totalPaid = pays.reduce((s, p) => s + p.paidAmount, 0)
  const totalInv = invs.reduce((s, i) => s + i.invoiceAmount, 0)
  const totalBank = pays.reduce((s, p) => s + p.bankFlowAmount, 0)

  const amountConsistent = totalPaid === totalBank && totalPaid === totalInv

  return [
    {
      key: 'amount',
      field: '合同总金额',
      contract: { source: contract.id, value: `￥${contract.amount.toLocaleString()}` },
      invoice: { source: '累计发票', value: `￥${totalInv.toLocaleString()}` },
      payment: { source: '累计付款', value: `￥${totalPaid.toLocaleString()}` },
      bankFlow: { source: '累计流水', value: `￥${totalBank.toLocaleString()}` },
      acceptance: { source: '-', value: '-' },
      consistent: amountConsistent,
      diffField: '付款金额 vs 银行流水',
      diffLeft: { source: '付款记录登记', value: `￥${totalPaid.toLocaleString()}` },
      diffRight: { source: '银行流水实付', value: `￥${totalBank.toLocaleString()}` },
      note: amountConsistent
        ? undefined
        : `付款登记金额与银行实际流水相差 ￥${(totalPaid - totalBank).toLocaleString()}，疑似手续费或漏记。`,
    },
    {
      key: 'phase',
      field: '验收款阶段',
      contract: { source: '合同条款', value: '验收后支付 60%' },
      invoice: {
        source: invPhase.invoiceNo,
        value: `￥${invPhase.invoiceAmount.toLocaleString()} @ ${invPhase.invoiceDate}`,
      },
      payment: {
        source: paidPhase.bankFlowNo,
        value: `￥${paidPhase.paidAmount.toLocaleString()} @ ${paidPhase.paidDate}`,
      },
      bankFlow: {
        source: paidPhase.bankFlowNo,
        value: `￥${paidPhase.bankFlowAmount.toLocaleString()}`,
      },
      acceptance: {
        source: '验收单',
        value: paidPhase.acceptanceDate ?? '未到验收阶段',
      },
      consistent: paidPhase.paidAmount === paidPhase.bankFlowAmount,
      diffField: '验收款 — 登记金额 vs 流水金额',
      diffLeft: {
        source: '付款登记',
        value: `￥${paidPhase.paidAmount.toLocaleString()}`,
      },
      diffRight: {
        source: '银行流水',
        value: `￥${paidPhase.bankFlowAmount.toLocaleString()}`,
      },
      note:
        paidPhase.paidAmount === paidPhase.bankFlowAmount
          ? undefined
          : `差额 ￥${(paidPhase.paidAmount - paidPhase.bankFlowAmount).toLocaleString()}，建议核对银行手续费扣减或退款。`,
    },
    {
      key: 'payee',
      field: '收款方一致性',
      contract: { source: '合同甲方', value: contract.party },
      invoice: { source: '发票抬头', value: invs[0]?.payer ?? '-' },
      payment: { source: '付款受款人', value: pays[0]?.payee ?? '-' },
      bankFlow: { source: '流水对手方', value: pays[0]?.payee ?? '-' },
      acceptance: { source: '-', value: '-' },
      consistent: true,
    },
    {
      key: 'acceptance',
      field: '验收时间 vs 付款时间',
      contract: { source: '验收标准', value: contract.acceptanceCriteria },
      invoice: { source: '-', value: '-' },
      payment: { source: '验收款付款', value: paidPhase.paidDate },
      bankFlow: { source: '-', value: '-' },
      acceptance: {
        source: '验收记录',
        value: paidPhase.acceptanceNote ?? '尚未验收',
      },
      consistent: Boolean(paidPhase.acceptanceDate),
      diffField: '验收完成 → 付款时序',
      diffLeft: { source: '应先验收', value: paidPhase.acceptanceDate ?? '未验收' },
      diffRight: { source: '实际付款', value: paidPhase.paidDate },
      note: paidPhase.acceptanceNote,
    },
    {
      key: 'invoice-type',
      field: '发票类型与税率',
      contract: { source: '合同约定', value: '增值税专用发票 13%' },
      invoice: { source: invPhase.invoiceNo, value: `专票 ${invPhase.taxRate}` },
      payment: { source: '-', value: '-' },
      bankFlow: { source: '-', value: '-' },
      acceptance: { source: '-', value: '-' },
      consistent: true,
    },
  ]
}

export default function DetailPage({ taskId, onBack }: Props) {
  const task = useMemo(() => getTaskById(taskId), [taskId])
  const contract = useMemo(() => getContract(task.contractId), [task.contractId])
  const matrix = useMemo(() => buildMatrix(task.contractId), [task.contractId])

  const [loading, setLoading] = useState(true)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    setLoading(true)
    const t = window.setTimeout(() => setLoading(false), 2000)
    return () => window.clearTimeout(t)
  }, [taskId, tick])

  const abnormalCount = matrix.filter((r) => !r.consistent).length
  const conclusion = abnormalCount
    ? `本次比对共扫描 ${matrix.length} 个关键比对项，发现 ${abnormalCount} 处异常。主要异常集中在付款金额与银行实际流水的差异（疑似手续费扣减或漏记），以及验收记录中存在 2 项轻微整改项尚未关闭。建议：① 核对银行手续费台账；② 关闭整改项后方可释放质保金；③ 复核发票与凭证号一一对应关系。整体一致率约 ${(((matrix.length - abnormalCount) / matrix.length) * 100).toFixed(0)}%，风险等级：中。`
    : `本次比对覆盖 ${matrix.length} 个关键比对项，所有字段在合同、发票、付款、银行流水、验收记录之间保持一致，未发现异常。整体一致率 100%，建议归档。`

  const { text: typed, done } = useTypewriter(conclusion, 22, !loading)

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Space>
        <Button icon={<ArrowLeftOutlined />} onClick={onBack}>
          返回任务列表
        </Button>
        <Button icon={<ReloadOutlined />} onClick={() => setTick((x) => x + 1)}>
          重新比对
        </Button>
        <Tag color="blue">{task.id}</Tag>
        <Tag color={abnormalCount ? 'red' : 'green'}>
          {abnormalCount ? `异常 ${abnormalCount} 项` : '一致'}
        </Tag>
      </Space>

      <Card title="合同基本信息" size="small">
        <Descriptions column={3} size="small">
          <Descriptions.Item label="合同编号">{contract.id}</Descriptions.Item>
          <Descriptions.Item label="合同名称" span={2}>
            {contract.name}
          </Descriptions.Item>
          <Descriptions.Item label="供应商">{contract.party}</Descriptions.Item>
          <Descriptions.Item label="签订日期">{contract.signDate}</Descriptions.Item>
          <Descriptions.Item label="合同金额">
            ￥{contract.amount.toLocaleString()}
          </Descriptions.Item>
          <Descriptions.Item label="付款条款" span={3}>
            {contract.paymentTerms}
          </Descriptions.Item>
          <Descriptions.Item label="交付期限">{contract.deliveryDate}</Descriptions.Item>
          <Descriptions.Item label="验收标准" span={2}>
            {contract.acceptanceCriteria}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <AIExtractCard clauses={contract.clauses} loading={loading} />

      <Card title="多源数据比对矩阵" size="small">
        {loading ? (
          <div style={{ textAlign: 'center', padding: 48 }}>
            <Spin tip="AI 正在比对合同 / 发票 / 付款 / 银行流水 / 验收记录..." size="large">
              <div style={{ height: 80 }} />
            </Spin>
          </div>
        ) : (
          <>
            {abnormalCount > 0 && (
              <Alert
                type="warning"
                showIcon
                style={{ marginBottom: 12 }}
                message={`检测到 ${abnormalCount} 项数据不一致，请展开行查看差异详情`}
              />
            )}
            <ComparisonMatrix rows={matrix} />
          </>
        )}
      </Card>

      <Card
        size="small"
        title={
          <Space>
            <RobotOutlined style={{ color: '#722ed1' }} />
            <span>AI 比对结论</span>
            {!done && !loading && <Tag color="processing">生成中</Tag>}
            {done && <Tag color="success">已完成</Tag>}
          </Space>
        }
      >
        {loading ? (
          <Text type="secondary">等待比对完成...</Text>
        ) : (
          <Paragraph style={{ marginBottom: 0, whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
            {typed}
            {!done && <span style={{ color: '#1677ff' }}>▌</span>}
          </Paragraph>
        )}
      </Card>
    </Space>
  )
}
