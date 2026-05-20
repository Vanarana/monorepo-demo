import type { Employee } from './employees'
import type { DimensionScore } from './scores'

export function buildBehaviorAnalysis(emp: Employee, dims: DimensionScore[]): string {
  const top = [...dims].sort((a, b) => b.score - a.score)[0]
  const weak = [...dims].sort((a, b) => a.score - b.score)[0]
  return (
    `综合考核分析报告（${emp.name}，${emp.department}-${emp.position}）：\n\n` +
    `根据多维度数据评估，员工本年度综合得分 ${emp.score} 分，评级为「${emp.rating}」，同比${emp.yoyChange >= 0 ? '上升' : '下降'} ${Math.abs(emp.yoyChange).toFixed(1)} 个百分点。\n\n` +
    `优势维度：${top.dimension}（${top.score} 分）。该员工在此方面持续展现出超越岗位预期的表现，能够主动承担挑战性任务并形成可复用的方法论。\n\n` +
    `待提升维度：${weak.dimension}（${weak.score} 分）。建议结合 OKR 拆解和 1-on-1 反馈机制，针对性补齐短板。\n\n` +
    `行为特征：在跨部门协作中沟通主动，问题闭环能力较强；面对模糊需求时倾向于先确认后落地，体现出较好的风险意识与责任感。`
  )
}

export function buildCareerAdvice(emp: Employee, dims: DimensionScore[]): string {
  const top = [...dims].sort((a, b) => b.score - a.score)[0]
  const tenure = emp.tenureYears
  const seniorPath =
    tenure >= 5
      ? '管理通道：储备团队 Leader / 部门负责人候选'
      : '专家通道：深耕领域，争取晋升资深/高级岗位'

  return (
    `AI 职业生涯发展建议（${emp.name}）：\n\n` +
    `方向一 · ${seniorPath}\n基于已有的 ${tenure} 年任职经验与「${top.dimension}」突出表现，建议在未来 12-18 个月内承担更大范围的项目或人员管理职责，向上游决策环节延伸。\n\n` +
    `方向二 · 横向能力拓展\n推荐参与跨部门轮岗或战略项目专班，扩展业务视野，避免能力陷入局部最优。可优先关注与「${emp.department}」上下游协同的关键节点。\n\n` +
    `方向三 · 影响力建设\n通过内部分享、技术/业务专栏、新人 mentor 等方式，沉淀方法论并放大组织价值。\n\n` +
    `推荐培训：\n• 《结构化思考与高效表达》——夯实输出能力\n• 《情境领导力 II》——为管理角色储备\n• 《数据驱动的决策方法》——提升专业纵深\n• 行业大会/标杆企业参访 1-2 次/年`
  )
}
