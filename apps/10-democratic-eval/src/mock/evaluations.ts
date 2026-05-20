import { DIMENSIONS } from './dimensions'

export interface DeptEval {
  dept: string
  headcount: number
  participants: number
  validForms: number
  avgScore: number
  // 各维度本年得分 0-100
  scores: Record<string, number>
  // 同比上年
  lastYearScores: Record<string, number>
}

export const SUMMARY = {
  totalParticipants: 326,
  validForms: 318,
  avgScore: 88.4,
  alerts: 2,
}

// 脱敏：以部室为统计单位，不涉及个人
export const DEPT_EVALS: DeptEval[] = [
  {
    dept: '综合管理处',
    headcount: 18,
    participants: 18,
    validForms: 18,
    avgScore: 90.2,
    scores: { duty: 91, coord: 89, skill: 88, responsibility: 92, integrity: 95 },
    lastYearScores: { duty: 89, coord: 85, skill: 87, responsibility: 90, integrity: 94 },
  },
  {
    dept: '人才发展处',
    headcount: 14,
    participants: 14,
    validForms: 13,
    avgScore: 87.9,
    scores: { duty: 88, coord: 90, skill: 86, responsibility: 87, integrity: 93 },
    lastYearScores: { duty: 86, coord: 86, skill: 85, responsibility: 86, integrity: 92 },
  },
  {
    dept: '薪酬绩效处',
    headcount: 12,
    participants: 12,
    validForms: 12,
    avgScore: 89.1,
    scores: { duty: 90, coord: 87, skill: 91, responsibility: 88, integrity: 94 },
    lastYearScores: { duty: 88, coord: 88, skill: 89, responsibility: 87, integrity: 93 },
  },
  {
    dept: '员工关系处',
    headcount: 10,
    participants: 10,
    validForms: 10,
    avgScore: 86.5,
    scores: { duty: 87, coord: 88, skill: 84, responsibility: 86, integrity: 92 },
    lastYearScores: { duty: 87, coord: 84, skill: 85, responsibility: 86, integrity: 92 },
  },
  {
    dept: '培训发展处',
    headcount: 11,
    participants: 11,
    validForms: 11,
    avgScore: 88.7,
    scores: { duty: 89, coord: 91, skill: 89, responsibility: 87, integrity: 93 },
    lastYearScores: { duty: 88, coord: 87, skill: 88, responsibility: 86, integrity: 92 },
  },
]

// 总体维度平均（用于雷达）
export function getOverallDimensionAvg(): Record<string, number> {
  const acc: Record<string, number> = {}
  DIMENSIONS.forEach((d) => {
    const sum = DEPT_EVALS.reduce((s, e) => s + e.scores[d.key], 0)
    acc[d.key] = Math.round((sum / DEPT_EVALS.length) * 10) / 10
  })
  return acc
}

export const AI_OVERVIEW_INSIGHTS: string[] = [
  '本期参评覆盖率 97.5%，较上一周期提升 2.1 个百分点，样本完整性处于较高水平。',
  '协调沟通维度部门间平均得分 89.0，同比上升约 3.2%；其中培训发展处与人才发展处跨部门协作得分增幅相对明显。',
  '廉洁自律维度各部门得分稳定在 92 分以上，整体趋势平稳，未出现统计意义上的异常波动。',
]

export function getDeptAnalysis(dept: string): string[] {
  const e = DEPT_EVALS.find((x) => x.dept === dept)
  if (!e) return []
  const dutyDelta = e.scores.duty - e.lastYearScores.duty
  const coordDelta = e.scores.coord - e.lastYearScores.coord
  const fmt = (n: number) => (n >= 0 ? `提升 ${n}` : `下降 ${Math.abs(n)}`)
  return [
    `${e.dept}本期有效问卷 ${e.validForms} 份，参评率 ${Math.round(
      (e.participants / e.headcount) * 100,
    )}%，样本基础充分。`,
    `履职情况维度得分 ${e.scores.duty}，同比${fmt(dutyDelta)}分；从问卷分布看，岗位职责完成度的认可比例集中在中上区间，整体趋势${
      dutyDelta >= 0 ? '向好' : '需关注'
    }。`,
    `协调沟通维度得分 ${e.scores.coord}，同比${fmt(coordDelta)}分；建议结合部室业务特点，关注跨处室协作场景中的信息同步与流程衔接环节。`,
    '以上分析基于本期匿名问卷统计结果，仅反映群体维度趋势，不构成对个人的评价结论。',
  ]
}
