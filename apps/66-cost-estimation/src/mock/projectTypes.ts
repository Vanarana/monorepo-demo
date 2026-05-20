export interface ProjectType {
  value: string
  label: string
  unit: string
  baseRate: number // 元/单位
}

export const projectTypes: ProjectType[] = [
  { value: 'road', label: '市政道路工程', unit: '公里', baseRate: 12800000 },
  { value: 'pipeline', label: '给排水管网工程', unit: '公里', baseRate: 5400000 },
  { value: 'bridge', label: '市政桥梁工程', unit: '延米', baseRate: 68000 },
  { value: 'tunnel', label: '城市隧道工程', unit: '延米', baseRate: 156000 },
  { value: 'landscape', label: '园林绿化工程', unit: '平方米', baseRate: 480 },
  { value: 'lighting', label: '道路照明工程', unit: '公里', baseRate: 860000 }
]

export const locations = [
  { value: 'jiangsu', label: '江苏省', coef: 1.08 },
  { value: 'zhejiang', label: '浙江省', coef: 1.12 },
  { value: 'anhui', label: '安徽省', coef: 0.94 },
  { value: 'shandong', label: '山东省', coef: 1.02 },
  { value: 'henan', label: '河南省', coef: 0.91 }
]
