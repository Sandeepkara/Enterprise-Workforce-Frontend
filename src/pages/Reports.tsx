import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { employees, monthlyAttendance, departmentHeadcount, leaveRequests, payrollRecords } from '../data/mockData'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

const leavePieData = [
  { name: 'Annual', value: leaveRequests.filter(r => r.leaveType === 'annual').length },
  { name: 'Sick', value: leaveRequests.filter(r => r.leaveType === 'sick').length },
  { name: 'Emergency', value: leaveRequests.filter(r => r.leaveType === 'emergency').length },
]

const payrollTrend = [
  { month: 'Nov', payroll: 680000 },
  { month: 'Dec', payroll: 695000 },
  { month: 'Jan', payroll: 710000 },
  { month: 'Feb', payroll: 718000 },
  { month: 'Mar', payroll: 729000 },
  { month: 'Apr', payroll: 742000 },
]

const departmentPayroll = employees.reduce<Record<string, number>>((acc, emp) => {
  acc[emp.department] = (acc[emp.department] || 0) + emp.salary
  return acc
}, {})
const deptPayrollData = Object.entries(departmentPayroll).map(([dept, total]) => ({ department: dept, total }))

export default function Reports() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
        <p className="text-sm text-gray-500 mt-0.5">Workforce insights and trends</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Employees', value: employees.length },
          { label: 'Active Employees', value: employees.filter(e => e.status === 'active').length },
          { label: 'Avg Attendance Rate', value: '89%' },
          { label: 'Leave Approval Rate', value: `${Math.round((leaveRequests.filter(r => r.status === 'approved').length / leaveRequests.length) * 100)}%` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Monthly Attendance */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Monthly Attendance (%)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyAttendance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" name="Present" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payroll Trend */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Payroll Trend (Last 6 Months)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={payrollTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString()}`, 'Payroll']} />
              <Line type="monotone" dataKey="payroll" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department Headcount */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Headcount by Department</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={departmentHeadcount} dataKey="count" nameKey="department" cx="50%" cy="50%" outerRadius={80}>
                {departmentHeadcount.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} formatter={(value) => <span className="text-xs">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Department Payroll */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Payroll by Department</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptPayrollData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="department" tick={{ fontSize: 11 }} width={80} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString()}`, 'Total Salary']} />
              <Bar dataKey="total" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Leave Type Breakdown */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-700 mb-4">Leave Requests by Type</h2>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <ResponsiveContainer width={200} height={180}>
            <PieChart>
              <Pie data={leavePieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                {leavePieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2">
            {leavePieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }}></span>
                <span className="text-sm text-gray-600">{d.name}: <strong>{d.value}</strong> request{d.value !== 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payroll Summary Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-700">Payroll Summary by Department</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['Department', 'Employees', 'Total Basic Salary', 'Total Net Salary'].map(h => (
                  <th key={h} className="px-5 py-3 text-left font-medium tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {Object.entries(departmentPayroll).map(([dept, total]) => {
                const deptEmployees = employees.filter(e => e.department === dept)
                const deptPayroll = payrollRecords.filter(r => r.department === dept)
                const netTotal = deptPayroll.reduce((s, r) => s + r.netSalary, 0)
                return (
                  <tr key={dept} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-800">{dept}</td>
                    <td className="px-5 py-3 text-gray-600">{deptEmployees.length}</td>
                    <td className="px-5 py-3 text-gray-600">${total.toLocaleString()}</td>
                    <td className="px-5 py-3 font-semibold text-gray-800">${netTotal.toLocaleString()}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
