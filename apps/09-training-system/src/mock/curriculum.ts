import type { DataNode } from 'antd/es/tree'

export interface CourseDetail {
  key: string
  title: string
  duration: string
  audience: string
  format: string
  objective: string
}

export const curriculumTree: DataNode[] = [
  {
    title: '通用胜任力体系',
    key: 'g',
    children: [
      { title: 'AI 通识与提示工程入门', key: 'g-1' },
      { title: '高效沟通与跨部门协作', key: 'g-2' },
      { title: '结构化思考与表达', key: 'g-3' }
    ]
  },
  {
    title: '技术专业线',
    key: 't',
    children: [
      {
        title: '研发基础能力',
        key: 't-1',
        children: [
          { title: '工程化与代码质量', key: 't-1-1' },
          { title: '系统设计入门', key: 't-1-2' }
        ]
      },
      {
        title: '架构与中高阶',
        key: 't-2',
        children: [
          { title: '高可用分布式架构', key: 't-2-1' },
          { title: 'AI 应用工程实践', key: 't-2-2' }
        ]
      }
    ]
  },
  {
    title: '管理者发展通道',
    key: 'm',
    children: [
      { title: '新晋管理者训练营', key: 'm-1' },
      { title: '目标管理与绩效辅导', key: 'm-2' },
      { title: '中层领导力进阶', key: 'm-3' }
    ]
  },
  {
    title: '业务专项',
    key: 'b',
    children: [
      { title: '大客户解决方案销售', key: 'b-1' },
      { title: '行业洞察与客户成功', key: 'b-2' }
    ]
  }
]

export const courseDetails: Record<string, CourseDetail> = {
  g: { key: 'g', title: '通用胜任力体系', duration: '体系', audience: '全员', format: '混合式', objective: '面向全体员工，构建 AI 时代的底层通用能力。' },
  'g-1': { key: 'g-1', title: 'AI 通识与提示工程入门', duration: '8 课时', audience: '全员', format: '线上录播 + 实操作业', objective: '帮助学员理解大模型基本原理，掌握日常工作中常见场景的提示词撰写与工具组合方法，能独立完成至少 3 个 AI 提效场景。' },
  'g-2': { key: 'g-2', title: '高效沟通与跨部门协作', duration: '12 课时', audience: '入职 1-3 年员工', format: '线下工作坊', objective: '掌握向上沟通、横向协同的核心方法，能够在跨部门项目中清晰表达诉求并推动共识达成。' },
  'g-3': { key: 'g-3', title: '结构化思考与表达', duration: '6 课时', audience: '全员', format: '线下课', objective: '建立 MECE、金字塔原理等结构化思维框架，提升书面与口头表达的逻辑性与说服力。' },
  t: { key: 't', title: '技术专业线', duration: '体系', audience: '技术中心', format: '混合式', objective: '面向技术中心 580 余名研发人员，建立从基础到高阶的能力进阶路径。' },
  't-1': { key: 't-1', title: '研发基础能力', duration: '阶段', audience: 'P1-P4', format: '混合式', objective: '夯实工程基本功，覆盖代码质量、调试、协作开发等基础课题。' },
  't-1-1': { key: 't-1-1', title: '工程化与代码质量', duration: '16 课时', audience: 'P1-P4 研发', format: '线上 + 代码评审实战', objective: '掌握自动化测试、Code Review、可读性重构等工程实践，将团队千行 Bug 率降低 30%。' },
  't-1-2': { key: 't-1-2', title: '系统设计入门', duration: '10 课时', audience: 'P3-P4 研发', format: '案例研讨', objective: '能够独立完成中等复杂度模块的设计文档撰写与方案评审，覆盖常见数据建模与接口设计模式。' },
  't-2': { key: 't-2', title: '架构与中高阶', duration: '阶段', audience: 'P5+', format: '导师制', objective: '面向中高级研发，培养系统级思考、技术选型与跨域协作能力。' },
  't-2-1': { key: 't-2-1', title: '高可用分布式架构', duration: '24 课时', audience: 'P5-P7 研发', format: '案例研讨 + 项目复盘', objective: '深入掌握分布式系统的一致性、容灾、容量评估方法，能够主导业务核心链路的架构设计。' },
  't-2-2': { key: 't-2-2', title: 'AI 应用工程实践', duration: '20 课时', audience: 'P5+ 研发', format: '项目制', objective: '掌握 RAG、Agent、Eval 等 AI 应用工程关键模式，能够主导一个生产级 AI 功能从 0 到 1 的交付。' },
  m: { key: 'm', title: '管理者发展通道', duration: '体系', audience: '管理岗', format: '训练营 + 教练', objective: '为各级管理者提供分层、连贯的发展路径，匹配组织梯队建设需求。' },
  'm-1': { key: 'm-1', title: '新晋管理者训练营', duration: '32 课时', audience: 'M1-M2', format: '6 周训练营', objective: '帮助新晋管理者完成从个人贡献者到团队带头人的角色切换，掌握目标拆解、1:1、团队建设等基本盘。' },
  'm-2': { key: 'm-2', title: '目标管理与绩效辅导', duration: '12 课时', audience: 'M1-M3', format: '工作坊', objective: '掌握 OKR 设定、过程辅导、绩效面谈三大场景的标准动作，提升团队目标达成率。' },
  'm-3': { key: 'm-3', title: '中层领导力进阶', duration: '40 课时', audience: 'M3+', format: '导师制 + 行动学习', objective: '面向中层管理者，培养战略解码、组织设计、人才盘点等核心能力，支撑业务规模化。' },
  b: { key: 'b', title: '业务专项', duration: '体系', audience: '商业中心', format: '混合式', objective: '匹配商业中心从产品销售到解决方案销售的转型需要。' },
  'b-1': { key: 'b-1', title: '大客户解决方案销售', duration: '24 课时', audience: '销售/售前', format: '线下 + 演练', objective: '掌握客户调研、价值主张设计、方案讲解、商务谈判全链路打法，提升大客户中标率。' },
  'b-2': { key: 'b-2', title: '行业洞察与客户成功', duration: '16 课时', audience: '行业线 + CSM', format: '案例研讨', objective: '建立金融、制造、零售等行业的基础认知与典型场景库，提升客户成功侧的专业话语权。' }
}
