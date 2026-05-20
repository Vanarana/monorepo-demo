export type TaskStatus = 'pending' | 'running' | 'done' | 'abnormal'
export type CompareType = '凭证-发票' | '合同-付款' | '合同-验收' | '银行流水-付款' | '全量比对'

export interface AuditTask {
  id: string
  name: string
  project: string
  contractId: string
  amount: number
  type: CompareType
  status: TaskStatus
  abnormalCount: number
  consistencyRate: number
  createdAt: string
  owner: string
}

export const auditTasks: AuditTask[] = [
  {
    id: 'T-2026-0517',
    name: '华东数据中心二期 - 设备采购比对',
    project: '华东数据中心二期建设',
    contractId: 'HT-2026-0301',
    amount: 8_650_000,
    type: '全量比对',
    status: 'abnormal',
    abnormalCount: 3,
    consistencyRate: 0.82,
    createdAt: '2026-05-17',
    owner: '张审计',
  },
  {
    id: 'T-2026-0512',
    name: '总部办公楼装修工程 - 履约验收比对',
    project: '总部办公楼装修',
    contractId: 'HT-2026-0188',
    amount: 3_200_000,
    type: '合同-验收',
    status: 'done',
    abnormalCount: 0,
    consistencyRate: 1.0,
    createdAt: '2026-05-12',
    owner: '李审计',
  },
  {
    id: 'T-2026-0509',
    name: 'IT 服务年度采购 - 凭证发票一致性',
    project: 'IT 服务年度采购',
    contractId: 'HT-2026-0145',
    amount: 1_280_000,
    type: '凭证-发票',
    status: 'done',
    abnormalCount: 1,
    consistencyRate: 0.94,
    createdAt: '2026-05-09',
    owner: '王审计',
  },
  {
    id: 'T-2026-0505',
    name: '原材料供应季度结算比对',
    project: '原材料供应',
    contractId: 'HT-2026-0102',
    amount: 5_460_000,
    type: '银行流水-付款',
    status: 'running',
    abnormalCount: 0,
    consistencyRate: 0,
    createdAt: '2026-05-05',
    owner: '赵审计',
  },
  {
    id: 'T-2026-0428',
    name: '广告投放费用真实性核查',
    project: '品牌推广 Q2',
    contractId: 'HT-2026-0077',
    amount: 980_000,
    type: '合同-付款',
    status: 'pending',
    abnormalCount: 0,
    consistencyRate: 0,
    createdAt: '2026-04-28',
    owner: '陈审计',
  },
]

export function getTaskById(id: string) {
  return auditTasks.find((t) => t.id === id) ?? auditTasks[0]
}

export function taskStats() {
  const pending = auditTasks.filter((t) => t.status === 'pending' || t.status === 'running').length
  const done = auditTasks.filter((t) => t.status === 'done').length
  const abnormal = auditTasks.reduce((s, t) => s + t.abnormalCount, 0)
  const completed = auditTasks.filter((t) => t.consistencyRate > 0)
  const rate = completed.length
    ? completed.reduce((s, t) => s + t.consistencyRate, 0) / completed.length
    : 0
  return { pending, done, abnormal, rate }
}
