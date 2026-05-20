import { useMemo, useState } from 'react'
import { Empty, Segmented, Space, Typography } from 'antd'
import type { Issue, Severity } from '@/mock/issues'
import IssueCard from './IssueCard'

const { Text } = Typography

interface Props {
  issues: Issue[]
  activeId: string | null
  onSelect: (id: string) => void
  animate: boolean
}

type Filter = 'all' | Severity

export default function IssueList({ issues, activeId, onSelect, animate }: Props) {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return issues
    return issues.filter((i) => i.severity === filter)
  }, [issues, filter])

  const counts = useMemo(() => ({
    all: issues.length,
    critical: issues.filter((i) => i.severity === 'critical').length,
    major: issues.filter((i) => i.severity === 'major').length,
    minor: issues.filter((i) => i.severity === 'minor').length,
  }), [issues])

  return (
    <Space direction="vertical" size={12} style={{ width: '100%' }}>
      <Space style={{ width: '100%', justifyContent: 'space-between' }}>
        <Text strong>问题清单</Text>
        <Text type="secondary" style={{ fontSize: 12 }}>共 {issues.length} 条</Text>
      </Space>
      <Segmented
        block
        value={filter}
        onChange={(v) => setFilter(v as Filter)}
        options={[
          { label: `全部(${counts.all})`, value: 'all' },
          { label: `严重(${counts.critical})`, value: 'critical' },
          { label: `一般(${counts.major})`, value: 'major' },
          { label: `轻微(${counts.minor})`, value: 'minor' },
        ]}
      />
      <div style={{ maxHeight: 560, overflowY: 'auto', paddingRight: 4 }}>
        {filtered.length === 0 ? (
          <Empty description="无匹配问题" />
        ) : (
          filtered.map((iss, idx) => (
            <IssueCard
              key={iss.id}
              issue={iss}
              index={issues.indexOf(iss)}
              active={activeId === iss.id}
              onClick={() => onSelect(iss.id)}
              animate={animate}
            />
          ))
        )}
      </div>
    </Space>
  )
}
