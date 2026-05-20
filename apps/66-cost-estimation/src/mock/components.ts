export interface ComponentItem {
  key: string
  name: string
  spec: string
  unit: string
  qty: number
  price: number
  category: string
}

// 按项目类型映射的构件清单（mock AI 识别结果）
export const componentsByType: Record<string, ComponentItem[]> = {
  road: [
    { key: 'r1', name: '沥青混凝土面层', spec: 'AC-13C, 厚4cm', unit: 'm²', qty: 18500, price: 78, category: '路面' },
    { key: 'r2', name: '沥青混凝土中面层', spec: 'AC-20C, 厚6cm', unit: 'm²', qty: 18500, price: 102, category: '路面' },
    { key: 'r3', name: '水稳碎石基层', spec: '5%水泥稳定, 厚20cm', unit: 'm²', qty: 19200, price: 64, category: '基层' },
    { key: 'r4', name: '级配碎石垫层', spec: '厚15cm', unit: 'm²', qty: 19800, price: 38, category: '垫层' },
    { key: 'r5', name: '路缘石', spec: '花岗岩 1000×300×150', unit: '米', qty: 3800, price: 95, category: '附属' },
    { key: 'r6', name: '人行道彩砖', spec: '透水砖 200×100×60', unit: 'm²', qty: 6200, price: 88, category: '人行道' },
    { key: 'r7', name: '雨水口', spec: '单篦 700×450', unit: '座', qty: 86, price: 680, category: '排水' },
    { key: 'r8', name: '雨水管道', spec: 'HDPE DN600', unit: '米', qty: 1800, price: 420, category: '排水' },
    { key: 'r9', name: '检查井', spec: '砖砌 φ1000', unit: '座', qty: 42, price: 2400, category: '排水' },
    { key: 'r10', name: '标线施划', spec: '热熔反光', unit: 'm²', qty: 1200, price: 42, category: '交安' },
    { key: 'r11', name: '交通标志牌', spec: '铝板 反光膜', unit: '块', qty: 38, price: 580, category: '交安' },
    { key: 'r12', name: '路灯', spec: 'LED 100W 12m', unit: '套', qty: 56, price: 4200, category: '照明' }
  ],
  pipeline: [
    { key: 'p1', name: '球墨铸铁给水管', spec: 'DN400 K9', unit: '米', qty: 2400, price: 580, category: '管材' },
    { key: 'p2', name: '球墨铸铁给水管', spec: 'DN200 K9', unit: '米', qty: 1800, price: 280, category: '管材' },
    { key: 'p3', name: '污水管 HDPE', spec: 'DN500 SN8', unit: '米', qty: 2200, price: 360, category: '管材' },
    { key: 'p4', name: '污水管 HDPE', spec: 'DN300 SN8', unit: '米', qty: 1600, price: 210, category: '管材' },
    { key: 'p5', name: '检查井', spec: '钢筋砼 φ1500', unit: '座', qty: 78, price: 4800, category: '附属' },
    { key: 'p6', name: '阀门井', spec: 'φ2000', unit: '座', qty: 24, price: 6500, category: '附属' },
    { key: 'p7', name: '消火栓', spec: 'SS100/65', unit: '套', qty: 36, price: 2800, category: '附属' },
    { key: 'p8', name: '管沟开挖', spec: '土方 含支护', unit: 'm³', qty: 18600, price: 56, category: '土方' },
    { key: 'p9', name: '砂石回填', spec: '中粗砂', unit: 'm³', qty: 9200, price: 88, category: '土方' },
    { key: 'p10', name: '管道试压', spec: '1.5MPa', unit: '段', qty: 28, price: 1600, category: '试验' },
    { key: 'p11', name: '阀门 DN400', spec: '蝶阀 法兰', unit: '个', qty: 18, price: 5400, category: '设备' }
  ],
  bridge: [
    { key: 'b1', name: '预应力混凝土箱梁', spec: 'C50 30m跨', unit: '片', qty: 24, price: 86000, category: '上部' },
    { key: 'b2', name: '现浇桥面板', spec: 'C40', unit: 'm³', qty: 380, price: 1200, category: '上部' },
    { key: 'b3', name: '桥墩', spec: 'C40 圆柱 φ1.8', unit: '个', qty: 12, price: 42000, category: '下部' },
    { key: 'b4', name: '桥台', spec: 'C30 重力式', unit: '座', qty: 4, price: 68000, category: '下部' },
    { key: 'b5', name: '钻孔灌注桩', spec: 'φ1.5 长30m C35', unit: '根', qty: 32, price: 28000, category: '基础' },
    { key: 'b6', name: '支座', spec: '球型 GPZ-5000', unit: '个', qty: 48, price: 8600, category: '附属' },
    { key: 'b7', name: '伸缩缝', spec: '模数式 80型', unit: '米', qty: 84, price: 3200, category: '附属' },
    { key: 'b8', name: '防撞护栏', spec: 'SS级 砼', unit: '米', qty: 720, price: 480, category: '附属' },
    { key: 'b9', name: '桥面铺装', spec: 'SMA-13 厚10cm', unit: 'm²', qty: 5400, price: 220, category: '附属' },
    { key: 'b10', name: '泄水管', spec: 'PVC DN150', unit: '米', qty: 280, price: 65, category: '排水' },
    { key: 'b11', name: '景观照明', spec: '桥侧灯带', unit: '米', qty: 720, price: 320, category: '照明' }
  ]
}

// 兜底
export function getComponents(type: string): ComponentItem[] {
  return componentsByType[type] || componentsByType.road
}
