export interface Department {
  code: string
  name: string
}

export const departments: Department[] = [
  { code: 'FIN', name: '财务管理部' },
  { code: 'HR', name: '人力资源部' },
  { code: 'IT', name: '信息技术部' },
  { code: 'MKT', name: '市场营销部' },
  { code: 'OPS', name: '运营管理部' },
  { code: 'RD', name: '研发中心' },
  { code: 'ADM', name: '行政管理部' },
  { code: 'SAL', name: '销售部' }
]

export const expenseCategories: string[] = [
  '人员薪酬',
  '办公费用',
  '差旅交通',
  '业务招待',
  '培训费用',
  '设备采购',
  '系统维护',
  '市场推广',
  '咨询服务',
  '其他费用'
]
