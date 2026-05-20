export interface Insight {
  title: string
  level: 'info' | 'warning' | 'danger'
  content: string
}

export const insights: Insight[] = [
  {
    title: '研发部设备采购超支 27.5%',
    level: 'danger',
    content: '研发部本季度设备采购实际支出 61.2 万，超出计划 13.2 万。结合采购明细，AI 检测到 8 月集中采购了高性能 GPU 服务器，建议下季度提前进入框架协议谈判，可节约约 9%。'
  },
  {
    title: '市场部品牌推广预算预警',
    level: 'warning',
    content: '市场部品牌推广执行率达 119.5%。AI 分析渠道投放 ROI，发现信息流广告转化成本环比上升 22%，建议将剩余预算向 KOL 内容合作倾斜。'
  },
  {
    title: '整体执行节奏健康',
    level: 'info',
    content: '12 项预算中 8 项执行率处于 90%-105% 健康区间。AI 预测年度总预算偏差将控制在 +3.8% 以内，符合财务管理部 ±5% 的考核目标。'
  }
]

export const conversation = [
  { role: 'user', text: '为什么研发部设备采购会超支这么多？' },
  { role: 'ai', text: '主要原因有三：1) Q3 模型训练业务量激增，临时追加采购 4 台 A100 服务器；2) 汇率波动导致进口设备成本上升约 6%；3) 部分采购未走集采渠道，单价偏高 8-12%。' },
  { role: 'user', text: '下季度有什么优化建议？' },
  { role: 'ai', text: '建议：①将算力需求纳入年度集采清单，统一议价；②与云厂商签订弹性算力补充协议，应对突发需求；③建立汇率对冲机制锁定关键设备成本。预计可节约 35-45 万元。' }
]
