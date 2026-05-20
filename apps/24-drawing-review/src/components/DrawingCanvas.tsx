import { Tooltip, Typography } from 'antd'
import type { Issue } from '@/mock/issues'
import { severityColor, severityLabel } from '@/mock/issues'

const { Text } = Typography

interface Props {
  drawingName: string
  issues: Issue[]
  activeId: string | null
  onSelect: (id: string) => void
}

const CANVAS_W = 800
const CANVAS_H = 600

export default function DrawingCanvas({ drawingName, issues, activeId, onSelect }: Props) {
  return (
    <div
      style={{
        position: 'relative',
        width: CANVAS_W,
        height: CANVAS_H,
        margin: '0 auto',
        background:
          'repeating-linear-gradient(0deg, #f0f0f0 0px, #f0f0f0 1px, #fafafa 1px, #fafafa 40px),' +
          'repeating-linear-gradient(90deg, #f0f0f0 0px, #f0f0f0 1px, #fafafa 1px, #fafafa 40px)',
        border: '1px solid #d9d9d9',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}
    >
      {/* fake titleblock */}
      <div
        style={{
          position: 'absolute',
          right: 12,
          bottom: 12,
          width: 220,
          padding: 12,
          background: '#fff',
          border: '1px solid #bfbfbf',
          fontSize: 12,
          color: '#595959',
        }}
      >
        <div style={{ borderBottom: '1px solid #d9d9d9', paddingBottom: 4, marginBottom: 4 }}>
          <Text strong>长睦指挥部 · 房建事业部</Text>
        </div>
        <div>图名: {drawingName}</div>
        <div>比例: 1:100</div>
        <div>日期: 2026-05</div>
      </div>

      {/* fake drawing strokes */}
      <svg width={CANVAS_W} height={CANVAS_H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <rect x={60} y={50} width={680} height={420} stroke="#8c8c8c" fill="none" strokeWidth={2} />
        <line x1={60} y1={260} x2={740} y2={260} stroke="#8c8c8c" strokeWidth={1} />
        <line x1={400} y1={50} x2={400} y2={470} stroke="#8c8c8c" strokeWidth={1} />
        <rect x={120} y={100} width={120} height={120} stroke="#8c8c8c" fill="none" strokeDasharray="4 4" />
        <rect x={440} y={100} width={180} height={120} stroke="#8c8c8c" fill="none" strokeDasharray="4 4" />
        <rect x={120} y={300} width={180} height={140} stroke="#8c8c8c" fill="none" strokeDasharray="4 4" />
        <rect x={440} y={300} width={200} height={140} stroke="#8c8c8c" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* issue boxes overlay */}
      {issues.map((iss, idx) => {
        const active = activeId === iss.id
        const color = severityColor(iss.severity)
        return (
          <Tooltip
            key={iss.id}
            title={
              <div style={{ maxWidth: 260 }}>
                <div>
                  <Text strong style={{ color: '#fff' }}>
                    [{severityLabel(iss.severity)}] {iss.category}
                  </Text>
                </div>
                <div style={{ fontSize: 12, marginTop: 4 }}>{iss.description}</div>
              </div>
            }
          >
            <div
              onClick={() => onSelect(iss.id)}
              style={{
                position: 'absolute',
                left: iss.x,
                top: iss.y,
                width: iss.w,
                height: iss.h,
                border: `2px ${active ? 'solid' : 'dashed'} ${color}`,
                background: active ? `${color}22` : `${color}10`,
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: active ? `0 0 0 3px ${color}33` : 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -10,
                  left: -2,
                  background: color,
                  color: '#fff',
                  fontSize: 11,
                  padding: '0 6px',
                  borderRadius: 2,
                  lineHeight: '18px',
                }}
              >
                #{idx + 1} {iss.category}
              </div>
            </div>
          </Tooltip>
        )
      })}
    </div>
  )
}
