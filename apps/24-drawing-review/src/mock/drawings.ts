export interface Drawing {
  id: string
  code: string
  name: string
  discipline: string
  version: string
  reviewer: string
  reviewedAt: string | null
  status: 'pending' | 'reviewing' | 'done'
  issueCount: number
  criticalCount: number
  cover: string // tone (灰阶颜色)
}

export const drawings: Drawing[] = [
  {
    id: 'DWG-001',
    code: 'JZ-2024-001',
    name: '建筑施工图-A栋住宅平面图',
    discipline: '建筑',
    version: 'V2.1',
    reviewer: '张工',
    reviewedAt: '2026-05-18 14:22',
    status: 'done',
    issueCount: 6,
    criticalCount: 2,
    cover: '#d9d9d9',
  },
  {
    id: 'DWG-002',
    code: 'JG-2024-002',
    name: '结构施工图-B栋基础布置图',
    discipline: '结构',
    version: 'V1.3',
    reviewer: '李工',
    reviewedAt: '2026-05-19 09:40',
    status: 'done',
    issueCount: 4,
    criticalCount: 1,
    cover: '#bfbfbf',
  },
  {
    id: 'DWG-003',
    code: 'JZ-2024-003',
    name: '建筑施工图-C栋立面图',
    discipline: '建筑',
    version: 'V1.0',
    reviewer: '王工',
    reviewedAt: null,
    status: 'pending',
    issueCount: 5,
    criticalCount: 1,
    cover: '#e8e8e8',
  },
  {
    id: 'DWG-004',
    code: 'JG-2024-004',
    name: '结构施工图-D栋梁配筋图',
    discipline: '结构',
    version: 'V2.0',
    reviewer: '赵工',
    reviewedAt: null,
    status: 'reviewing',
    issueCount: 7,
    criticalCount: 3,
    cover: '#c7c7c7',
  },
  {
    id: 'DWG-005',
    code: 'SD-2024-005',
    name: '给排水施工图-地下室管线图',
    discipline: '给排水',
    version: 'V1.1',
    reviewer: '孙工',
    reviewedAt: '2026-05-15 11:10',
    status: 'done',
    issueCount: 3,
    criticalCount: 0,
    cover: '#dcdcdc',
  },
]

export function getDrawing(id: string): Drawing | undefined {
  return drawings.find((d) => d.id === id)
}
