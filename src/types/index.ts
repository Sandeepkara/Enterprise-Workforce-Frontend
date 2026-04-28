export interface Employee {
  id: string
  name: string
  email: string
  department: string
  position: string
  status: 'active' | 'inactive' | 'on-leave'
  joinDate: string
  avatar?: string
  phone: string
  salary: number
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  employeeName: string
  department: string
  date: string
  checkIn: string
  checkOut: string
  status: 'present' | 'absent' | 'late' | 'half-day'
  hours: number
}

export interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  department: string
  leaveType: 'annual' | 'sick' | 'maternity' | 'paternity' | 'emergency' | 'unpaid'
  startDate: string
  endDate: string
  days: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  appliedOn: string
}

export interface PayrollRecord {
  id: string
  employeeId: string
  employeeName: string
  department: string
  position: string
  basicSalary: number
  allowances: number
  deductions: number
  netSalary: number
  payPeriod: string
  status: 'paid' | 'pending' | 'processing'
}

export interface KpiCard {
  title: string
  value: string | number
  change: number
  icon: React.ComponentType<{ className?: string }>
  color: string
}
