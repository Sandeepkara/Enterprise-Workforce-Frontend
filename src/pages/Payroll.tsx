import { DollarSign, TrendingUp, Users, CreditCard } from 'lucide-react'
import Badge from '../components/Badge'
import { payrollRecords } from '../data/mockData'
import type { PayrollRecord } from '../types'

const statusConfig: Record<PayrollRecord['status'], { label: string; variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  paid: { label: 'Paid', variant: 'success' },
  pending: { label: 'Pending', variant: 'warning' },
  processing: { label: 'Processing', variant: 'info' },
}

const totalPayroll = payrollRecords.reduce((sum, r) => sum + r.netSalary, 0)
const totalAllowances = payrollRecords.reduce((sum, r) => sum + r.allowances, 0)
const totalDeductions = payrollRecords.reduce((sum, r) => sum + r.deductions, 0)

export default function Payroll() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Payroll</h1>
        <p className="text-sm text-gray-500 mt-0.5">April 2026 payroll overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: 'Total Payroll', value: `$${totalPayroll.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-500' },
          { title: 'Total Allowances', value: `$${totalAllowances.toLocaleString()}`, icon: TrendingUp, color: 'bg-emerald-500' },
          { title: 'Total Deductions', value: `$${totalDeductions.toLocaleString()}`, icon: CreditCard, color: 'bg-red-500' },
          { title: 'Employees Paid', value: payrollRecords.filter(r => r.status === 'paid').length, icon: Users, color: 'bg-violet-500' },
        ].map(({ title, value, icon: Icon, color }) => (
          <div key={title} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-700">Payroll Records – April 2026</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['Employee', 'Department', 'Position', 'Basic Salary', 'Allowances', 'Deductions', 'Net Salary', 'Status'].map(h => (
                  <th key={h} className="px-5 py-3 text-left font-medium tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {payrollRecords.map(rec => (
                <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-gray-800">{rec.employeeName}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.department}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.position}</td>
                  <td className="px-5 py-3 text-gray-600">${rec.basicSalary.toLocaleString()}</td>
                  <td className="px-5 py-3 text-emerald-600">+${rec.allowances.toLocaleString()}</td>
                  <td className="px-5 py-3 text-red-500">-${rec.deductions.toLocaleString()}</td>
                  <td className="px-5 py-3 font-semibold text-gray-800">${rec.netSalary.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <Badge label={statusConfig[rec.status].label} variant={statusConfig[rec.status].variant} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
