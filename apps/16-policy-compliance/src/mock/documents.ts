export type DocType = '发文' | '制度' | '通知' | '请示'

export interface DocLine {
  no: number
  text: string
  /** mark id linking to a risk */
  mark?: string
  level?: 'high' | 'mid' | 'low'
}

export interface MockDocument {
  id: string
  title: string
  type: DocType
  department: string
  author: string
  date: string
  summary: string
  lines: DocLine[]
}

export const mockDocuments: MockDocument[] = [
  {
    id: 'DOC-2026-0117',
    title: '关于调整子公司对外担保审批权限的请示',
    type: '请示',
    department: '财务部',
    author: '张文博',
    date: '2026-05-12',
    summary: '拟下放部分对外担保审批权限至子公司董事会，单笔不超过 5000 万元。',
    lines: [
      { no: 1, text: '一、背景：为提升经营决策效率，拟调整对外担保审批权限。' },
      { no: 2, text: '二、调整方案：将单笔 5000 万元以下的对外担保审批权下放至子公司董事会决议。', mark: 'R1', level: 'high' },
      { no: 3, text: '三、原制度规定：所有对外担保须经集团董事会审议通过。', mark: 'R2', level: 'mid' },
      { no: 4, text: '四、风控措施：子公司须每季度报送担保情况备案。', mark: 'R3', level: 'low' },
      { no: 5, text: '五、生效时间：拟自文件印发之日起立即执行，原制度同步废止。', mark: 'R4', level: 'mid' },
      { no: 6, text: '六、附则：本请示由财务部负责解释。' }
    ]
  },
  {
    id: 'DOC-2026-0103',
    title: '关于发放 2025 年度年终绩效奖励的通知',
    type: '通知',
    department: '人力资源部',
    author: '李慧敏',
    date: '2026-05-08',
    summary: '按部门系数发放年终奖，总额约 3200 万元。',
    lines: [
      { no: 1, text: '一、发放范围：截至 2025 年 12 月 31 日在册的全体正式员工。' },
      { no: 2, text: '二、发放标准：按月度绩效得分 × 部门系数计算，最高不设上限。', mark: 'R1', level: 'high' },
      { no: 3, text: '三、发放金额：人均预计 3.8 万元，总额约 3200 万元。' },
      { no: 4, text: '四、发放时间：拟于本通知印发后 5 个工作日内一次性发放。', mark: 'R2', level: 'mid' },
      { no: 5, text: '五、审批程序：本通知经人力资源部部务会审议通过。', mark: 'R3', level: 'high' }
    ]
  },
  {
    id: 'DOC-2026-0099',
    title: '集团采购管理办法（修订稿）',
    type: '制度',
    department: '采购部',
    author: '王建国',
    date: '2026-04-29',
    summary: '修订采购分级权限、招标门槛与供应商准入标准。',
    lines: [
      { no: 1, text: '第一条 为规范采购行为，特制定本办法。' },
      { no: 2, text: '第二条 单笔 200 万元以下采购，由采购部负责人直接审批。', mark: 'R1', level: 'mid' },
      { no: 3, text: '第三条 200 万元以上至 1000 万元，经分管副总裁审批即可。', mark: 'R2', level: 'high' },
      { no: 4, text: '第四条 紧急采购可先签合同后补审批手续。', mark: 'R3', level: 'high' },
      { no: 5, text: '第五条 供应商准入实行年度审核，与上级《集团供应商管理细则》第 12 条要求一致。' },
      { no: 6, text: '第六条 本办法自发布之日起施行。' }
    ]
  },
  {
    id: 'DOC-2026-0085',
    title: '关于召开 2026 年第二季度经营分析会的通知',
    type: '通知',
    department: '办公室',
    author: '陈思远',
    date: '2026-04-22',
    summary: '组织 2026 Q2 经营分析会，要求各子公司一把手参会。',
    lines: [
      { no: 1, text: '一、会议时间：2026 年 5 月 25 日 9:00。' },
      { no: 2, text: '二、参会人员：集团领导、各子公司董事长及总经理。' },
      { no: 3, text: '三、会议议程：通报 Q1 经营情况，部署 Q2 工作。' },
      { no: 4, text: '四、请各单位务必参加，不得请假。', mark: 'R1', level: 'low' }
    ]
  }
]
