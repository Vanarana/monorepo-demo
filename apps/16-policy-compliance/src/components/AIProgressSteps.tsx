import { Steps } from 'antd'
import {
  CloudUploadOutlined,
  FileSearchOutlined,
  AuditOutlined,
  FileDoneOutlined
} from '@ant-design/icons'

interface Props {
  current: number
  status?: 'wait' | 'process' | 'finish' | 'error'
}

export default function AIProgressSteps({ current, status = 'process' }: Props) {
  return (
    <Steps
      size="small"
      current={current}
      status={status}
      items={[
        { title: '上传文件', icon: <CloudUploadOutlined /> },
        { title: 'AI 解析', icon: <FileSearchOutlined /> },
        { title: '比对制度', icon: <AuditOutlined /> },
        { title: '生成报告', icon: <FileDoneOutlined /> }
      ]}
    />
  )
}
