export interface TrainingNeed {
  title: string
  detail: string
  priority: '高' | '中' | '低'
  tag: string
}

export const aiIdentifiedNeeds: TrainingNeed[] = [
  {
    title: '中级研发人员架构思维提升',
    detail:
      'P4-P5 群体占比 41%，但在系统设计、跨模块协作方面能力分布不均，是制约技术中心交付效率的关键瓶颈，建议优先建设架构与工程化方向课程。',
    priority: '高',
    tag: '能力缺口'
  },
  {
    title: 'AI 通识与提示工程普及',
    detail:
      '结合行业趋势与企业 AI 化战略，全员需要建立 AI 工具使用与提示词工程基础能力，覆盖技术、产品、运营三类岗位。',
    priority: '高',
    tag: '战略匹配'
  },
  {
    title: '新晋管理者领导力训练营',
    detail:
      '过去 12 个月晋升至 M1/M2 的管理者约 56 人，普遍缺乏目标管理、绩效辅导、跨部门沟通的体系化训练。',
    priority: '高',
    tag: '梯队建设'
  },
  {
    title: '销售团队大客户解决方案能力',
    detail:
      '商业中心从产品销售向解决方案销售转型，现有培训以产品知识为主，缺少行业洞察与方案讲解类内容。',
    priority: '中',
    tag: '业务转型'
  },
  {
    title: '专家通道知识沉淀与传承',
    detail:
      'P8+ 专家仅占 8%，建议通过内训师认证、专家课程录制等方式将稀缺经验资产化，缓解高阶人才稀缺压力。',
    priority: '中',
    tag: '组织资产'
  }
]
