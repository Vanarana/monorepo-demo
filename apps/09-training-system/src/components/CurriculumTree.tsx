import { Tree } from 'antd'
import type { DataNode } from 'antd/es/tree'

interface Props {
  data: DataNode[]
  selectedKey?: string
  onSelect: (key: string) => void
}

export default function CurriculumTree({ data, selectedKey, onSelect }: Props) {
  return (
    <Tree
      treeData={data}
      defaultExpandAll
      blockNode
      selectedKeys={selectedKey ? [selectedKey] : []}
      onSelect={(keys) => {
        if (keys[0]) onSelect(String(keys[0]))
      }}
    />
  )
}
