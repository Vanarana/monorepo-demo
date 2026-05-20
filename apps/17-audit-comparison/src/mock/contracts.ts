export interface ExtractedClause {
  label: string
  value: string
  confidence: number
}

export interface Contract {
  id: string
  name: string
  party: string
  signDate: string
  amount: number
  paymentTerms: string
  deliveryDate: string
  acceptanceCriteria: string
  clauses: ExtractedClause[]
}

export const contracts: Record<string, Contract> = {
  'HT-2026-0301': {
    id: 'HT-2026-0301',
    name: '华东数据中心二期设备采购合同',
    party: '杭州云擎科技有限公司',
    signDate: '2026-03-01',
    amount: 8_650_000,
    paymentTerms: '签约预付 30%，验收后 60%，质保金 10%（一年期）',
    deliveryDate: '2026-05-15',
    acceptanceCriteria: '设备到货后 15 个工作日内完成上架与联调测试',
    clauses: [
      { label: '合同总金额', value: '￥8,650,000', confidence: 0.99 },
      { label: '付款方式', value: '30% / 60% / 10% 分三期', confidence: 0.97 },
      { label: '交付期限', value: '2026-05-15 前', confidence: 0.95 },
      { label: '质保期', value: '12 个月', confidence: 0.94 },
      { label: '违约金比例', value: '逾期每日 0.05%', confidence: 0.91 },
      { label: '验收标准', value: '上架联调 15 个工作日', confidence: 0.88 },
      { label: '发票类型', value: '增值税专用发票 13%', confidence: 0.96 },
    ],
  },
  'HT-2026-0188': {
    id: 'HT-2026-0188',
    name: '总部办公楼装修工程合同',
    party: '上海博远建筑装饰',
    signDate: '2026-02-10',
    amount: 3_200_000,
    paymentTerms: '按进度节点 40/40/20',
    deliveryDate: '2026-04-30',
    acceptanceCriteria: '甲方组织验收，整改 7 日内完成',
    clauses: [
      { label: '合同总金额', value: '￥3,200,000', confidence: 0.99 },
      { label: '付款方式', value: '40/40/20 分三期', confidence: 0.96 },
      { label: '工期', value: '2026-02-10 至 2026-04-30', confidence: 0.93 },
      { label: '质保期', value: '24 个月', confidence: 0.92 },
      { label: '发票类型', value: '增值税专用发票 9%', confidence: 0.95 },
    ],
  },
}

export function getContract(id: string): Contract {
  return contracts[id] ?? contracts['HT-2026-0301']
}
