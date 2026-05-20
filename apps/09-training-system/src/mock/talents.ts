export interface TalentSlice {
  label: string
  value: number
  color: string
}

export const overviewStats = {
  totalEmployees: 1280,
  departments: 18,
  coverage: 87,
  avgHours: 42
}

export const byPosition: TalentSlice[] = [
  { label: '研发工程师', value: 38, color: '#1677ff' },
  { label: '产品经理', value: 12, color: '#13c2c2' },
  { label: '市场销售', value: 22, color: '#52c41a' },
  { label: '运营客服', value: 18, color: '#faad14' },
  { label: '职能管理', value: 10, color: '#722ed1' }
]

export const byLevel: TalentSlice[] = [
  { label: 'P1-P3 初级', value: 32, color: '#91caff' },
  { label: 'P4-P5 中级', value: 41, color: '#1677ff' },
  { label: 'P6-P7 高级', value: 19, color: '#0958d9' },
  { label: 'P8+ 专家', value: 8, color: '#003eb3' }
]

export const byDepartment: TalentSlice[] = [
  { label: '技术中心', value: 45, color: '#1677ff' },
  { label: '产品中心', value: 15, color: '#13c2c2' },
  { label: '商业中心', value: 20, color: '#52c41a' },
  { label: '运营中心', value: 12, color: '#faad14' },
  { label: '职能中心', value: 8, color: '#722ed1' }
]
