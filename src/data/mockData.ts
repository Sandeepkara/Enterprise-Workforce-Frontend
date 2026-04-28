import type { Employee, AttendanceRecord, LeaveRequest, PayrollRecord } from '../types'

export const employees: Employee[] = [
  { id: 'E001', name: 'Alice Johnson', email: 'alice.johnson@company.com', department: 'Engineering', position: 'Senior Engineer', status: 'active', joinDate: '2021-03-15', phone: '+1-555-0101', salary: 95000 },
  { id: 'E002', name: 'Bob Martinez', email: 'bob.martinez@company.com', department: 'Marketing', position: 'Marketing Manager', status: 'active', joinDate: '2020-07-01', phone: '+1-555-0102', salary: 78000 },
  { id: 'E003', name: 'Carol Davis', email: 'carol.davis@company.com', department: 'HR', position: 'HR Specialist', status: 'active', joinDate: '2022-01-10', phone: '+1-555-0103', salary: 62000 },
  { id: 'E004', name: 'David Kim', email: 'david.kim@company.com', department: 'Finance', position: 'Financial Analyst', status: 'on-leave', joinDate: '2019-11-20', phone: '+1-555-0104', salary: 71000 },
  { id: 'E005', name: 'Eva Williams', email: 'eva.williams@company.com', department: 'Engineering', position: 'Frontend Developer', status: 'active', joinDate: '2023-02-28', phone: '+1-555-0105', salary: 82000 },
  { id: 'E006', name: 'Frank Brown', email: 'frank.brown@company.com', department: 'Sales', position: 'Sales Executive', status: 'active', joinDate: '2021-09-05', phone: '+1-555-0106', salary: 68000 },
  { id: 'E007', name: 'Grace Lee', email: 'grace.lee@company.com', department: 'Engineering', position: 'Backend Developer', status: 'active', joinDate: '2022-06-15', phone: '+1-555-0107', salary: 88000 },
  { id: 'E008', name: 'Henry Wilson', email: 'henry.wilson@company.com', department: 'Operations', position: 'Operations Manager', status: 'inactive', joinDate: '2018-04-22', phone: '+1-555-0108', salary: 84000 },
  { id: 'E009', name: 'Isla Thompson', email: 'isla.thompson@company.com', department: 'Marketing', position: 'Content Strategist', status: 'active', joinDate: '2023-07-11', phone: '+1-555-0109', salary: 59000 },
  { id: 'E010', name: 'James Garcia', email: 'james.garcia@company.com', department: 'Finance', position: 'Senior Accountant', status: 'active', joinDate: '2020-03-30', phone: '+1-555-0110', salary: 76000 },
]

export const attendanceRecords: AttendanceRecord[] = [
  { id: 'A001', employeeId: 'E001', employeeName: 'Alice Johnson', department: 'Engineering', date: '2026-04-28', checkIn: '09:02', checkOut: '18:05', status: 'present', hours: 9 },
  { id: 'A002', employeeId: 'E002', employeeName: 'Bob Martinez', department: 'Marketing', date: '2026-04-28', checkIn: '09:15', checkOut: '18:00', status: 'present', hours: 8.75 },
  { id: 'A003', employeeId: 'E003', employeeName: 'Carol Davis', department: 'HR', date: '2026-04-28', checkIn: '--', checkOut: '--', status: 'absent', hours: 0 },
  { id: 'A004', employeeId: 'E004', employeeName: 'David Kim', department: 'Finance', date: '2026-04-28', checkIn: '--', checkOut: '--', status: 'absent', hours: 0 },
  { id: 'A005', employeeId: 'E005', employeeName: 'Eva Williams', department: 'Engineering', date: '2026-04-28', checkIn: '09:45', checkOut: '18:00', status: 'late', hours: 8.25 },
  { id: 'A006', employeeId: 'E006', employeeName: 'Frank Brown', department: 'Sales', date: '2026-04-28', checkIn: '09:00', checkOut: '13:00', status: 'half-day', hours: 4 },
  { id: 'A007', employeeId: 'E007', employeeName: 'Grace Lee', department: 'Engineering', date: '2026-04-28', checkIn: '08:58', checkOut: '18:02', status: 'present', hours: 9 },
  { id: 'A008', employeeId: 'E009', employeeName: 'Isla Thompson', department: 'Marketing', date: '2026-04-28', checkIn: '09:05', checkOut: '18:10', status: 'present', hours: 9 },
  { id: 'A009', employeeId: 'E010', employeeName: 'James Garcia', department: 'Finance', date: '2026-04-28', checkIn: '09:01', checkOut: '18:00', status: 'present', hours: 9 },
]

export const leaveRequests: LeaveRequest[] = [
  { id: 'L001', employeeId: 'E004', employeeName: 'David Kim', department: 'Finance', leaveType: 'sick', startDate: '2026-04-20', endDate: '2026-04-28', days: 7, reason: 'Medical procedure and recovery', status: 'approved', appliedOn: '2026-04-18' },
  { id: 'L002', employeeId: 'E005', employeeName: 'Eva Williams', department: 'Engineering', leaveType: 'annual', startDate: '2026-05-05', endDate: '2026-05-09', days: 5, reason: 'Family vacation', status: 'pending', appliedOn: '2026-04-25' },
  { id: 'L003', employeeId: 'E003', employeeName: 'Carol Davis', department: 'HR', leaveType: 'emergency', startDate: '2026-04-28', endDate: '2026-04-28', days: 1, reason: 'Family emergency', status: 'pending', appliedOn: '2026-04-28' },
  { id: 'L004', employeeId: 'E002', employeeName: 'Bob Martinez', department: 'Marketing', leaveType: 'annual', startDate: '2026-05-12', endDate: '2026-05-16', days: 5, reason: 'Personal travel', status: 'approved', appliedOn: '2026-04-20' },
  { id: 'L005', employeeId: 'E001', employeeName: 'Alice Johnson', department: 'Engineering', leaveType: 'sick', startDate: '2026-04-10', endDate: '2026-04-11', days: 2, reason: 'Flu', status: 'approved', appliedOn: '2026-04-10' },
  { id: 'L006', employeeId: 'E007', employeeName: 'Grace Lee', department: 'Engineering', leaveType: 'annual', startDate: '2026-06-02', endDate: '2026-06-06', days: 5, reason: 'Holiday trip', status: 'rejected', appliedOn: '2026-04-22' },
]

export const payrollRecords: PayrollRecord[] = [
  { id: 'P001', employeeId: 'E001', employeeName: 'Alice Johnson', department: 'Engineering', position: 'Senior Engineer', basicSalary: 95000, allowances: 9500, deductions: 15200, netSalary: 89300, payPeriod: 'April 2026', status: 'paid' },
  { id: 'P002', employeeId: 'E002', employeeName: 'Bob Martinez', department: 'Marketing', position: 'Marketing Manager', basicSalary: 78000, allowances: 7800, deductions: 12480, netSalary: 73320, payPeriod: 'April 2026', status: 'paid' },
  { id: 'P003', employeeId: 'E003', employeeName: 'Carol Davis', department: 'HR', position: 'HR Specialist', basicSalary: 62000, allowances: 6200, deductions: 9920, netSalary: 58280, payPeriod: 'April 2026', status: 'processing' },
  { id: 'P004', employeeId: 'E004', employeeName: 'David Kim', department: 'Finance', position: 'Financial Analyst', basicSalary: 71000, allowances: 7100, deductions: 11360, netSalary: 66740, payPeriod: 'April 2026', status: 'pending' },
  { id: 'P005', employeeId: 'E005', employeeName: 'Eva Williams', department: 'Engineering', position: 'Frontend Developer', basicSalary: 82000, allowances: 8200, deductions: 13120, netSalary: 77080, payPeriod: 'April 2026', status: 'paid' },
  { id: 'P006', employeeId: 'E006', employeeName: 'Frank Brown', department: 'Sales', position: 'Sales Executive', basicSalary: 68000, allowances: 6800, deductions: 10880, netSalary: 63920, payPeriod: 'April 2026', status: 'paid' },
  { id: 'P007', employeeId: 'E007', employeeName: 'Grace Lee', department: 'Engineering', position: 'Backend Developer', basicSalary: 88000, allowances: 8800, deductions: 14080, netSalary: 82720, payPeriod: 'April 2026', status: 'processing' },
  { id: 'P008', employeeId: 'E008', employeeName: 'Henry Wilson', department: 'Operations', position: 'Operations Manager', basicSalary: 84000, allowances: 8400, deductions: 13440, netSalary: 78960, payPeriod: 'April 2026', status: 'pending' },
]

export const departmentHeadcount = [
  { department: 'Engineering', count: 3 },
  { department: 'Marketing', count: 2 },
  { department: 'HR', count: 1 },
  { department: 'Finance', count: 2 },
  { department: 'Sales', count: 1 },
  { department: 'Operations', count: 1 },
]

export const monthlyAttendance = [
  { month: 'Nov', present: 85, absent: 10, late: 5 },
  { month: 'Dec', present: 82, absent: 12, late: 6 },
  { month: 'Jan', present: 88, absent: 8, late: 4 },
  { month: 'Feb', present: 90, absent: 6, late: 4 },
  { month: 'Mar', present: 87, absent: 9, late: 4 },
  { month: 'Apr', present: 89, absent: 7, late: 4 },
]

export const leaveBalance = [
  { type: 'Annual', used: 8, total: 20 },
  { type: 'Sick', used: 3, total: 10 },
  { type: 'Emergency', used: 1, total: 5 },
]
