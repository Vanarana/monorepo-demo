export type Rating = '优秀' | '良好' | '待改进'

export interface Employee {
  id: string
  empNo: string
  name: string
  department: string
  position: string
  tenureYears: number
  score: number
  yoyChange: number // 同比变化（百分点）
  rating: Rating
}

export const departments = ['研发中心', '产品中心', '市场部', '人力资源部', '财务部', '运营部']

const rate = (s: number): Rating => (s >= 90 ? '优秀' : s >= 75 ? '良好' : '待改进')

const raw: Array<Omit<Employee, 'rating'>> = [
  { id: 'E001', empNo: 'HR-2018-001', name: '陈思远', department: '研发中心', position: '高级前端工程师', tenureYears: 6, score: 93.2, yoyChange: 4.1 },
  { id: 'E002', empNo: 'HR-2019-027', name: '林婉清', department: '产品中心', position: '产品经理', tenureYears: 5, score: 88.6, yoyChange: 2.3 },
  { id: 'E003', empNo: 'HR-2020-104', name: '赵子轩', department: '研发中心', position: '后端工程师', tenureYears: 4, score: 81.4, yoyChange: -1.2 },
  { id: 'E004', empNo: 'HR-2017-012', name: '王雪梅', department: '人力资源部', position: 'HRBP', tenureYears: 7, score: 91.0, yoyChange: 3.5 },
  { id: 'E005', empNo: 'HR-2021-203', name: '刘浩然', department: '市场部', position: '市场专员', tenureYears: 3, score: 72.8, yoyChange: -3.6 },
  { id: 'E006', empNo: 'HR-2016-008', name: '孙佳宁', department: '财务部', position: '财务主管', tenureYears: 8, score: 89.4, yoyChange: 1.1 },
  { id: 'E007', empNo: 'HR-2022-301', name: '吴俊杰', department: '研发中心', position: '初级工程师', tenureYears: 2, score: 76.5, yoyChange: 5.8 },
  { id: 'E008', empNo: 'HR-2018-045', name: '黄丽华', department: '运营部', position: '运营经理', tenureYears: 6, score: 86.7, yoyChange: 0.4 },
  { id: 'E009', empNo: 'HR-2019-077', name: '徐天磊', department: '产品中心', position: '高级产品设计师', tenureYears: 5, score: 90.8, yoyChange: 2.7 },
  { id: 'E010', empNo: 'HR-2023-401', name: '何思琪', department: '市场部', position: '品牌策划', tenureYears: 1, score: 78.3, yoyChange: 7.2 },
  { id: 'E011', empNo: 'HR-2015-003', name: '郑文博', department: '研发中心', position: '技术总监', tenureYears: 9, score: 94.5, yoyChange: 1.8 },
  { id: 'E012', empNo: 'HR-2020-152', name: '冯雅琴', department: '人力资源部', position: '招聘专员', tenureYears: 4, score: 83.2, yoyChange: 0.9 },
  { id: 'E013', empNo: 'HR-2021-228', name: '高远航', department: '运营部', position: '用户运营', tenureYears: 3, score: 69.5, yoyChange: -5.1 }
]

export const employees: Employee[] = raw.map((e) => ({ ...e, rating: rate(e.score) }))
