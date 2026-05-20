import { useEffect, useMemo, useState } from 'react'
import { Card, Col, Row, Button, Space, Tag, message, Spin, Statistic, Divider } from 'antd'
import { ThunderboltOutlined, ReloadOutlined, FileSearchOutlined } from '@ant-design/icons'
import FileSelector from '@/components/FileSelector'
import DocumentViewer from '@/components/DocumentViewer'
import RiskPanel from '@/components/RiskPanel'
import AIProgressSteps from '@/components/AIProgressSteps'
import type { MockDocument } from '@/mock/documents'
import { mockRisks, type Risk } from '@/mock/risks'

type Phase = 'idle' | 'analyzing' | 'done'

export default function WorkbenchPage() {
  const [doc, setDoc] = useState<MockDocument | undefined>()
  const [phase, setPhase] = useState<Phase>('idle')
  const [stepCurrent, setStepCurrent] = useState(0)
  const [activeMark, setActiveMark] = useState<string | undefined>()
  const [msg, msgCtx] = message.useMessage()

  const risks: Risk[] = useMemo(() => (doc ? mockRisks[doc.id] ?? [] : []), [doc])

  useEffect(() => {
    if (phase !== 'analyzing') return
    const totalMs = 1800
    const stepMs = totalMs / 4
    let i = 0
    setStepCurrent(0)
    const t = window.setInterval(() => {
      i += 1
      setStepCurrent(i)
      if (i >= 4) {
        window.clearInterval(t)
        setPhase('done')
        msg.success('AI 审核完成')
      }
    }, stepMs)
    return () => window.clearInterval(t)
  }, [phase, msg])

  const handleSelect = (d: MockDocument) => {
    if (phase === 'analyzing') return
    setDoc(d)
    setPhase('analyzing')
    setStepCurrent(0)
    setActiveMark(undefined)
  }

  const handleRerun = () => {
    if (!doc) return
    setPhase('analyzing')
    setStepCurrent(0)
    setActiveMark(undefined)
  }

  const handleReset = () => {
    setDoc(undefined)
    setPhase('idle')
    setStepCurrent(0)
    setActiveMark(undefined)
  }

  const highCount = risks.filter((r) => r.level === 'high').length
  const midCount = risks.filter((r) => r.level === 'mid').length
  const lowCount = risks.filter((r) => r.level === 'low').length

  return (
    <div>
      {msgCtx}
      <Card size="small" style={{ marginBottom: 12 }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <AIProgressSteps current={stepCurrent} status={phase === 'analyzing' ? 'process' : phase === 'done' ? 'finish' : 'wait'} />
          </Col>
          <Col>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleRerun} disabled={!doc || phase === 'analyzing'}>
                重新审核
              </Button>
              <Button icon={<ThunderboltOutlined />} type="primary" onClick={handleReset}>
                新建审核
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {phase === 'done' && doc && (
        <Card size="small" style={{ marginBottom: 12 }}>
          <Row gutter={16}>
            <Col span={5}>
              <Statistic title="文件类型" value={doc.type} />
            </Col>
            <Col span={5}>
              <Statistic title="风险总数" value={risks.length} suffix="项" />
            </Col>
            <Col span={4}>
              <Statistic title="高风险" value={highCount} valueStyle={{ color: '#cf1322' }} />
            </Col>
            <Col span={4}>
              <Statistic title="中风险" value={midCount} valueStyle={{ color: '#d48806' }} />
            </Col>
            <Col span={4}>
              <Statistic title="低风险" value={lowCount} valueStyle={{ color: '#1677ff' }} />
            </Col>
            <Col span={2} style={{ textAlign: 'right' }}>
              {highCount > 0 ? <Tag color="red">建议驳回</Tag> : midCount > 0 ? <Tag color="orange">需修订</Tag> : <Tag color="green">可通过</Tag>}
            </Col>
          </Row>
        </Card>
      )}

      <Row gutter={12} style={{ height: 'calc(100vh - 280px)', minHeight: 520 }}>
        <Col span={5} style={{ height: '100%' }}>
          <Card
            size="small"
            title={<span><FileSearchOutlined /> 待审核文件</span>}
            style={{ height: '100%' }}
            bodyStyle={{ height: 'calc(100% - 46px)', overflow: 'auto' }}
          >
            <FileSelector selectedId={doc?.id} onSelect={handleSelect} disabled={phase === 'analyzing'} />
          </Card>
        </Col>
        <Col span={11} style={{ height: '100%' }}>
          <Spin spinning={phase === 'analyzing'} tip="AI 解析中...">
            <div style={{ height: 'calc(100vh - 280px)', minHeight: 520 }}>
              <DocumentViewer
                doc={phase === 'done' ? doc : doc && phase === 'analyzing' ? doc : doc}
                risks={phase === 'done' ? risks : []}
                highlightMarkId={activeMark}
                onLineClick={setActiveMark}
              />
            </div>
          </Spin>
        </Col>
        <Col span={8} style={{ height: '100%' }}>
          <RiskPanel
            risks={phase === 'done' ? risks : []}
            activeMark={activeMark}
            onPick={setActiveMark}
            loading={phase === 'analyzing'}
          />
        </Col>
      </Row>
      <Divider style={{ margin: '12px 0 4px' }} />
      <div style={{ textAlign: 'center', color: '#999', fontSize: 12 }}>
        提示：AI 审核结果仅供参考，重大事项请结合人工复核与相关制度文件最终确认。
      </div>
    </div>
  )
}
