import EmployeeList from '@/components/EmployeeList'
import type { Employee } from '@/mock/employees'

interface Props {
  onView: (emp: Employee) => void
}

export default function HomePage({ onView }: Props) {
  return <EmployeeList onView={onView} />
}
