export type Severity = 'critical' | 'major' | 'minor'

export interface Issue {
  id: string
  drawingId: string
  // bbox in canvas coordinates (canvas 800x600)
  x: number
  y: number
  w: number
  h: number
  severity: Severity
  category: string
  layer: string
  description: string
  suggestion: string
  rule: string
}

export const issues: Issue[] = [
  // DWG-001 建筑施工图-A栋住宅平面图
  {
    id: 'IS-001',
    drawingId: 'DWG-001',
    x: 80, y: 90, w: 140, h: 90,
    severity: 'critical',
    category: '消防疏散',
    layer: 'A-FIRE',
    description: '检测到疏散走道宽度仅 1.0m，不满足《建筑设计防火规范》GB50016-2014 第 5.5.18 条要求的最小 1.1m。',
    suggestion: '建议将该走道宽度调整至不小于 1.1m，并复核相邻房间布局。',
    rule: 'GB50016-2014 5.5.18',
  },
  {
    id: 'IS-002',
    drawingId: 'DWG-001',
    x: 320, y: 60, w: 110, h: 70,
    severity: 'critical',
    category: '尺寸标注',
    layer: 'A-DIM',
    description: '轴线 ④-⑤ 间标注尺寸 3300 与建筑模数 3M 模数不一致，可能存在标注错误。',
    suggestion: '建议核对原始设计模数，统一为 3300 或 3600。',
    rule: '《房屋建筑制图统一标准》GB/T50001 11.1.4',
  },
  {
    id: 'IS-003',
    drawingId: 'DWG-001',
    x: 540, y: 140, w: 130, h: 100,
    severity: 'major',
    category: '门窗洞口',
    layer: 'A-WINDOW',
    description: '主卧外窗洞口高度 2100mm，与立面图中标注 2400mm 不一致。',
    suggestion: '建议核对建筑立面与平面图一致性，修正洞口标注。',
    rule: '专业一致性校核',
  },
  {
    id: 'IS-004',
    drawingId: 'DWG-001',
    x: 200, y: 320, w: 90, h: 80,
    severity: 'major',
    category: '无障碍设计',
    layer: 'A-ACC',
    description: '入户门净宽 850mm，未满足无障碍住宅要求 ≥900mm。',
    suggestion: '建议将入户门洞口调整为 1000mm，门扇净宽 ≥900mm。',
    rule: 'GB50763-2012 8.1.2',
  },
  {
    id: 'IS-005',
    drawingId: 'DWG-001',
    x: 420, y: 360, w: 120, h: 90,
    severity: 'minor',
    category: '图例符号',
    layer: 'A-ANNO',
    description: '卫生间地漏图例与设计说明中所列符号不一致。',
    suggestion: '统一使用设计说明中第 3.4 节定义的标准地漏图例。',
    rule: '制图统一标准',
  },
  {
    id: 'IS-006',
    drawingId: 'DWG-001',
    x: 620, y: 380, w: 110, h: 80,
    severity: 'minor',
    category: '文字标注',
    layer: 'A-TEXT',
    description: '阳台栏杆高度标注缺失。',
    suggestion: '补充标注阳台栏杆高度，且不应低于 1.10m。',
    rule: 'GB50096-2011 5.6.2',
  },

  // DWG-002 结构施工图-B栋基础布置图
  {
    id: 'IS-101',
    drawingId: 'DWG-002',
    x: 120, y: 110, w: 140, h: 100,
    severity: 'critical',
    category: '基础配筋',
    layer: 'S-FND',
    description: '独立基础 J-3 底板配筋 Φ12@200，按荷载估算不满足抗弯承载力要求。',
    suggestion: '建议复核底板配筋，建议调整为 Φ14@150。',
    rule: 'GB50007-2011 8.2.7',
  },
  {
    id: 'IS-102',
    drawingId: 'DWG-002',
    x: 360, y: 180, w: 130, h: 110,
    severity: 'major',
    category: '混凝土等级',
    layer: 'S-NOTE',
    description: '基础混凝土强度等级标注 C25，与结构总说明 C30 不一致。',
    suggestion: '建议统一基础混凝土强度等级为 C30。',
    rule: '专业一致性校核',
  },
  {
    id: 'IS-103',
    drawingId: 'DWG-002',
    x: 540, y: 260, w: 120, h: 90,
    severity: 'major',
    category: '钢筋保护层',
    layer: 'S-RFT',
    description: '基础保护层厚度标注 35mm，环境类别 二a 应不小于 40mm。',
    suggestion: '修正保护层厚度为 40mm。',
    rule: 'GB50010-2010 8.2.1',
  },
  {
    id: 'IS-104',
    drawingId: 'DWG-002',
    x: 200, y: 420, w: 110, h: 80,
    severity: 'minor',
    category: '标高',
    layer: 'S-LEVEL',
    description: '基础顶标高 -1.500 与建筑±0.000 关系标注不清。',
    suggestion: '补充基础顶标高与建筑标高对照说明。',
    rule: '制图统一标准',
  },

  // DWG-003 建筑施工图-C栋立面图
  {
    id: 'IS-201',
    drawingId: 'DWG-003',
    x: 100, y: 80, w: 150, h: 110,
    severity: 'critical',
    category: '防火间距',
    layer: 'A-FIRE',
    description: '南立面与相邻建筑距离 5.8m，不满足一类高层 9m 的防火间距要求。',
    suggestion: '建议调整建筑位置或采取防火墙措施。',
    rule: 'GB50016-2014 5.2.2',
  },
  {
    id: 'IS-202',
    drawingId: 'DWG-003',
    x: 340, y: 120, w: 130, h: 100,
    severity: 'major',
    category: '外墙材料',
    layer: 'A-WALL',
    description: '外墙保温材料标注 B2 级，高层住宅应采用 A 级材料。',
    suggestion: '调整外墙保温材料为 A 级。',
    rule: 'GB50016-2014 6.7.4',
  },
  {
    id: 'IS-203',
    drawingId: 'DWG-003',
    x: 530, y: 200, w: 120, h: 90,
    severity: 'major',
    category: '层高',
    layer: 'A-FLOOR',
    description: '标准层层高 3.0m，剪力墙结构净高仅 2.65m，不满足住宅净高 2.7m 要求。',
    suggestion: '建议调整结构梁高或层高至满足净高要求。',
    rule: 'GB50096-2011 5.5.1',
  },
  {
    id: 'IS-204',
    drawingId: 'DWG-003',
    x: 180, y: 360, w: 110, h: 90,
    severity: 'minor',
    category: '标高',
    layer: 'A-LEVEL',
    description: '室外地坪标高未标注。',
    suggestion: '补充室外地坪相对标高。',
    rule: '制图统一标准',
  },
  {
    id: 'IS-205',
    drawingId: 'DWG-003',
    x: 480, y: 400, w: 130, h: 100,
    severity: 'minor',
    category: '材料图例',
    layer: 'A-ANNO',
    description: '立面材料分色图例缺失。',
    suggestion: '补充立面材料分色图例。',
    rule: '制图统一标准',
  },

  // DWG-004 结构施工图-D栋梁配筋图
  {
    id: 'IS-301',
    drawingId: 'DWG-004',
    x: 90, y: 100, w: 140, h: 100,
    severity: 'critical',
    category: '梁配筋',
    layer: 'S-BEAM',
    description: 'KL5 跨中底筋 4Φ20，计算配筋面积不足。',
    suggestion: '调整底筋为 4Φ22 或增加架立筋。',
    rule: 'GB50010-2010 6.2.10',
  },
  {
    id: 'IS-302',
    drawingId: 'DWG-004',
    x: 280, y: 130, w: 130, h: 100,
    severity: 'critical',
    category: '箍筋加密',
    layer: 'S-BEAM',
    description: 'KL7 支座处箍筋加密区长度未满足 1.5h0 要求。',
    suggestion: '加密区长度按 ≥1.5h0 调整。',
    rule: 'GB50011-2010 6.3.3',
  },
  {
    id: 'IS-303',
    drawingId: 'DWG-004',
    x: 470, y: 160, w: 120, h: 100,
    severity: 'critical',
    category: '锚固长度',
    layer: 'S-BEAM',
    description: '梁纵筋伸入支座锚固长度 200mm，不满足 La 要求。',
    suggestion: '锚固长度按 La ≥ 35d 修正。',
    rule: 'GB50010-2010 8.3.1',
  },
  {
    id: 'IS-304',
    drawingId: 'DWG-004',
    x: 620, y: 220, w: 130, h: 100,
    severity: 'major',
    category: '梁截面',
    layer: 'S-BEAM',
    description: 'KL9 截面 250x500，跨度 7.5m 偏小。',
    suggestion: '建议调整截面为 250x600。',
    rule: '结构设计经验校核',
  },
  {
    id: 'IS-305',
    drawingId: 'DWG-004',
    x: 150, y: 360, w: 110, h: 90,
    severity: 'major',
    category: '梁编号',
    layer: 'S-LABEL',
    description: 'KL3 与 KL3a 编号重复。',
    suggestion: '修正梁编号避免重复。',
    rule: '制图统一标准',
  },
  {
    id: 'IS-306',
    drawingId: 'DWG-004',
    x: 380, y: 400, w: 110, h: 80,
    severity: 'minor',
    category: '标注',
    layer: 'S-DIM',
    description: '梁宽标注与几何尺寸不一致。',
    suggestion: '复核标注尺寸。',
    rule: '制图统一标准',
  },
  {
    id: 'IS-307',
    drawingId: 'DWG-004',
    x: 560, y: 420, w: 130, h: 90,
    severity: 'minor',
    category: '说明',
    layer: 'S-NOTE',
    description: '图纸说明中钢筋等级标注不全。',
    suggestion: '补全 HRB400 钢筋等级说明。',
    rule: '制图统一标准',
  },

  // DWG-005 给排水施工图
  {
    id: 'IS-401',
    drawingId: 'DWG-005',
    x: 120, y: 130, w: 140, h: 100,
    severity: 'major',
    category: '管道坡度',
    layer: 'P-PIPE',
    description: '排水主管坡度 0.5%，DN150 管最小坡度应 ≥0.6%。',
    suggestion: '调整坡度至 ≥0.6%。',
    rule: 'GB50015-2019 4.5.6',
  },
  {
    id: 'IS-402',
    drawingId: 'DWG-005',
    x: 380, y: 220, w: 130, h: 100,
    severity: 'major',
    category: '管道间距',
    layer: 'P-PIPE',
    description: '给水管与污水管平行布置间距仅 0.3m，不满足卫生间距要求。',
    suggestion: '调整管间距 ≥0.5m。',
    rule: 'GB50015-2019 3.6.4',
  },
  {
    id: 'IS-403',
    drawingId: 'DWG-005',
    x: 560, y: 360, w: 130, h: 100,
    severity: 'minor',
    category: '标注',
    layer: 'P-ANNO',
    description: '阀门图例未在图例表中说明。',
    suggestion: '在图例表中补充阀门图例说明。',
    rule: '制图统一标准',
  },
]

export function getIssuesByDrawing(drawingId: string): Issue[] {
  return issues.filter((i) => i.drawingId === drawingId)
}

export function severityColor(s: Severity): string {
  if (s === 'critical') return '#ff4d4f'
  if (s === 'major') return '#faad14'
  return '#1677ff'
}

export function severityLabel(s: Severity): string {
  if (s === 'critical') return '严重'
  if (s === 'major') return '一般'
  return '轻微'
}
