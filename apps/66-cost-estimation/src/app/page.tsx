import { useState } from 'react'
import { Space, Steps, Card, Alert } from 'antd'
import ProjectForm, { ProjectFormValues } from '@/components/ProjectForm'
import AIIdentifyPanel from '@/components/AIIdentifyPanel'
import EstimateResult from '@/components/EstimateResult'
import { getComponents, ComponentItem } from '@/mock/components'
import { projectTypes, locations } from '@/mock/projectTypes'

export interface EstimateSnapshot {
  type: string
  scale: number
  unitLabel: string
  total: number
  unitCost: number
  components: ComponentItem[]
}

interface Props {
  onSnapshot: (s: EstimateSnapshot) => void
}

export default function WorkbenchPage({ onSnapshot }: Props) {
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(0)
  const [snapshot, setSnapshot] = useState<EstimateSnapshot | null>(null)

  const run = (v: ProjectFormValues) => {
    setLoading(true)
    setStep(0)
    setSnapshot(null)
    // Step progression
    const t1 = window.setTimeout(() => setStep(1), 700)
    const t2 = window.setTimeout(() => setStep(2), 1500)
    const t3 = window.setTimeout(() => setStep(3), 2300)
    const t4 = window.setTimeout(() => {
      const comps = getComponents(v.type)
      const subtotal = comps.reduce((s, c) => s + c.qty * c.price, 0)
      const loc = locations.find((l) => l.value === v.location)
      const coef = loc ? loc.coef : 1
      // 附加费率（管理费/利润/规费/税金 等 ~ 28%）
      const total = Math.round(subtotal * coef * 1.28)
      const pt = projectTypes.find((p) => p.value === v.type)!
      const unitCost = Math.round(total / v.scale)
      const snap: EstimateSnapshot = {
        type: v.type,
        scale: v.scale,
        unitLabel: `元/${pt.unit}`,
        total,
        unitCost,
        components: comps
      }
      setSnapshot(snap)
      onSnapshot(snap)
      setLoading(false)
    }, 3100)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
  }

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <ProjectForm onEstimate={run} loading={loading} />

      {loading && (
        <Card size="small" title="🤖 AI 测算引擎运行中">
          <Steps
            current={step}
            items={[
              { title: '图纸识别', description: 'CV 模型解析构件' },
              { title: '构件分析', description: '规格 / 数量提取' },
              { title: '历史比对', description: '检索相似项目' },
              { title: '价格预测', description: '回归模型推断' }
            ]}
          />
          <Alert
            style={{ marginTop: 16 }}
            type="info"
            showIcon
            message="正在调用 AI 模型集群，预计耗时 3 秒"
            description="本次测算融合 ResNet-50 图像识别模型 + XGBoost 历史项目回归模型，综合输出预测结果及置信度。"
          />
        </Card>
      )}

      {snapshot && !loading && (
        <>
          <AIIdentifyPanel components={snapshot.components} />
          <EstimateResult
            total={snapshot.total}
            type={snapshot.type}
            unitLabel={snapshot.unitLabel}
            unitCost={snapshot.unitCost}
          />
        </>
      )}

      {!snapshot && !loading && (
        <Alert
          message="请填写项目参数并点击「AI 智能测算」"
          description="系统将自动识别图纸构件、检索历史项目、生成造价预测及置信区间。Demo 全部为 Mock 数据。"
          type="info"
          showIcon
        />
      )}
    </Space>
  )
}
