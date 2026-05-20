export interface PaymentRecord {
  contractId: string
  phase: string
  plannedAmount: number
  paidAmount: number
  paidDate: string
  bankFlowNo: string
  bankFlowAmount: number
  payee: string
  acceptanceDate?: string
  acceptanceNote?: string
}

export const payments: PaymentRecord[] = [
  {
    contractId: 'HT-2026-0301',
    phase: '预付款（30%）',
    plannedAmount: 2_595_000,
    paidAmount: 2_595_000,
    paidDate: '2026-03-05',
    bankFlowNo: 'BF20260305-00871',
    bankFlowAmount: 2_595_000,
    payee: '杭州云擎科技有限公司',
  },
  {
    contractId: 'HT-2026-0301',
    phase: '验收款（60%）',
    plannedAmount: 5_190_000,
    paidAmount: 5_190_000,
    paidDate: '2026-05-22',
    bankFlowNo: 'BF20260522-01193',
    bankFlowAmount: 5_180_000,
    payee: '杭州云擎科技有限公司',
    acceptanceDate: '2026-05-20',
    acceptanceNote: '联调测试通过，存在 2 项轻微整改项',
  },
  {
    contractId: 'HT-2026-0301',
    phase: '质保金（10%）',
    plannedAmount: 865_000,
    paidAmount: 0,
    paidDate: '-',
    bankFlowNo: '-',
    bankFlowAmount: 0,
    payee: '-',
  },
  {
    contractId: 'HT-2026-0188',
    phase: '首付款（40%）',
    plannedAmount: 1_280_000,
    paidAmount: 1_280_000,
    paidDate: '2026-02-12',
    bankFlowNo: 'BF20260212-00211',
    bankFlowAmount: 1_280_000,
    payee: '上海博远建筑装饰',
  },
]

export function getPaymentsByContract(contractId: string) {
  return payments.filter((p) => p.contractId === contractId)
}
