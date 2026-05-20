export interface Dimension {
  key: string
  label: string
  description: string
}

export const DIMENSIONS: Dimension[] = [
  { key: 'duty', label: '履职情况', description: '岗位职责完成度与工作成效统计' },
  { key: 'coord', label: '协调沟通', description: '跨部门协作与信息传递效率统计' },
  { key: 'skill', label: '专业能力', description: '业务专业水平与持续学习情况统计' },
  { key: 'responsibility', label: '责任担当', description: '承担重要任务与攻坚克难情况统计' },
  { key: 'integrity', label: '廉洁自律', description: '遵守规章制度与廉政情况统计' },
]
