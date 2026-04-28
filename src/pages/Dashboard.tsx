import { Users, Clock, CalendarOff, DollarSign } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import StatCard from '../components/StatCard'
import { employees, monthlyAttendance, departmentHeadcount, leaveRequests } from '../data/mockData'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

const stats = [
  { title: 'Total Employees', value: employees.length, change: 5.2, icon: Users, color: 'bg-blue-500' },
  { title: 'Present Today', value: 7, change: 2.1, icon: Clock, color: 'bg-emerald-500' },
  { title: 'On Leave', value: leaveRequests.filter(l => l.status === 'approved' && new Date(l.endDate) >= new Date()).length, change: -1.5, icon: CalendarOff, color: 'bg-amber-500' },
  { title: 'Payroll This Month', value: '$742K', change: 3.8, icon: DollarSign, color: 'bg-violet-500' },
]

const recentActivity = [
  { action: 'Leave Approved', detail: 'Bob Martinez - Annual Leave (May 12–16)', time: '2h ago', type: 'success' },
  { action: 'New Employee', detail: 'Isla Thompson joined Marketing', time: '1d ago', type: 'info' },
  { action: 'Payroll Processed', detail: 'April 2026 payroll for 8 employees', time: '2d ago', type: 'success' },
  { action: 'Leave Rejected', detail: 'Grace Lee - Annual Leave (Jun 2–6)', time: '3d ago', type: 'danger' },
  { action: 'Attendance Alert', detail: 'Eva Williams marked late today', time: 'Today', type: 'warning' },
]

const typeColors: Record<string, string> = {
  success: 'bg-emerald-100 text-emerald-700',
  info: 'bg-blue-100 text-blue-700',
  danger: 'bg-red-100 text-red-700',
  warning: 'bg-yellow-100 text-yellow-700',
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Attendance Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Attendance Trend (Last 6 Months)</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyAttendance} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" name="Present" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="late" name="Late" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department Headcount */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Headcount by Department</h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={departmentHeadcount} dataKey="count" nameKey="department" cx="50%" cy="50%" outerRadius={80} label={false}>
                {departmentHeadcount.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [value, name]} />
              <Legend iconType="circle" iconSize={8} formatter={(value) => <span className="text-xs">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-700 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[item.type]}`}>
                  {item.action}
                </span>
                <span className="text-sm text-gray-600">{item.detail}</span>
              </div>
              <span className="text-xs text-gray-400 shrink-0 ml-4">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
