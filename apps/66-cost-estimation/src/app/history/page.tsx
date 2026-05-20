import HistoryCompare from '@/components/HistoryCompare'
import type { EstimateSnapshot } from '@/app/page'

interface Props {
  snapshot: EstimateSnapshot | null
}

export default function HistoryPage({ snapshot }: Props) {
  return (
    <HistoryCompare
      type={snapshot?.type ?? null}
      scale={snapshot?.scale ?? 0}
      currentTotal={snapshot?.total ?? 0}
      currentUnitCost={snapshot?.unitCost ?? 0}
      unitLabel={snapshot?.unitLabel ?? ''}
    />
  )
}
