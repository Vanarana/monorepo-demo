export type HistoryStatus = '已完成' | '审核中' | '已驳回'

export interface HistoryItem {
  id: string
  fileName: string
  docType: string
  reviewer: string
  reviewedAt: string
  highCount: number
  midCount: number
  lowCount: number
  total: number
  topLevel: 'high' | 'mid' | 'low'
  status: HistoryStatus
}

export const mockHistory: HistoryItem[] = [
  { id: 'H-2026-0518-01', fileName: '关于调整子公司对外担保审批权限的请示', docType: '请示', reviewer: '风控审计部·孙岚', reviewedAt: '2026-05-18 10:24', highCount: 1, midCount: 2, lowCount: 1, total: 4, topLevel: 'high', status: '已驳回' },
  { id: 'H-2026-0517-02', fileName: '关于发放 2025 年度年终绩效奖励的通知', docType: '通知', reviewer: '风控审计部·吴峰', reviewedAt: '2026-05-17 15:46', highCount: 2, midCount: 1, lowCount: 0, total: 3, topLevel: 'high', status: '已驳回' },
  { id: 'H-2026-0515-04', fileName: '集团采购管理办法（修订稿）', docType: '制度', reviewer: '风控审计部·李薇', reviewedAt: '2026-05-15 09:11', highCount: 2, midCount: 1, lowCount: 0, total: 3, topLevel: 'high', status: '审核中' },
  { id: 'H-2026-0514-01', fileName: '关于召开 2026 年第二季度经营分析会的通知', docType: '通知', reviewer: '风控审计部·孙岚', reviewedAt: '2026-05-14 14:02', highCount: 0, midCount: 0, lowCount: 1, total: 1, topLevel: 'low', status: '已完成' },
  { id: 'H-2026-0511-03', fileName: '关于成立数字化转型工作专班的通知', docType: '通知', reviewer: '风控审计部·吴峰', reviewedAt: '2026-05-11 11:28', highCount: 0, midCount: 2, lowCount: 1, total: 3, topLevel: 'mid', status: '已完成' },
  { id: 'H-2026-0508-02', fileName: '关于优化差旅费报销标准的请示', docType: '请示', reviewer: '风控审计部·李薇', reviewedAt: '2026-05-08 16:55', highCount: 0, midCount: 1, lowCount: 2, total: 3, topLevel: 'mid', status: '已完成' },
  { id: 'H-2026-0506-01', fileName: '集团信息安全管理办法', docType: '制度', reviewer: '风控审计部·孙岚', reviewedAt: '2026-05-06 10:03', highCount: 1, midCount: 1, lowCount: 0, total: 2, topLevel: 'high', status: '已完成' },
  { id: 'H-2026-0429-05', fileName: '关于聘任王某某同志为副总经理的请示', docType: '请示', reviewer: '风控审计部·吴峰', reviewedAt: '2026-04-29 09:32', highCount: 1, midCount: 0, lowCount: 1, total: 2, topLevel: 'high', status: '已完成' },
  { id: 'H-2026-0425-02', fileName: '2026 年度合规培训计划', docType: '发文', reviewer: '风控审计部·李薇', reviewedAt: '2026-04-25 13:50', highCount: 0, midCount: 0, lowCount: 0, total: 0, topLevel: 'low', status: '已完成' }
]
