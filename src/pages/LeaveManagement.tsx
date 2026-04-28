import { useState } from 'react'
import { Check, X } from 'lucide-react'
import Badge from '../components/Badge'
import { leaveRequests as initialRequests } from '../data/mockData'
import type { LeaveRequest } from '../types'

const statusConfig: Record<LeaveRequest['status'], { label: string; variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  pending: { label: 'Pending', variant: 'warning' },
  approved: { label: 'Approved', variant: 'success' },
  rejected: { label: 'Rejected', variant: 'danger' },
}

const leaveTypeLabel: Record<LeaveRequest['leaveType'], string> = {
  annual: 'Annual', sick: 'Sick', maternity: 'Maternity',
  paternity: 'Paternity', emergency: 'Emergency', unpaid: 'Unpaid',
}

export default function LeaveManagement() {
  const [requests, setRequests] = useState<LeaveRequest[]>(initialRequests)
  const [filter, setFilter] = useState<LeaveRequest['status'] | 'all'>('all')

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter)

  const updateStatus = (id: string, status: 'approved' | 'rejected') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  const summary = {
    pending: requests.filter(r => r.status === 'pending').length,
    approved: requests.filter(r => r.status === 'approved').length,
    rejected: requests.filter(r => r.status === 'rejected').length,
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Leave Management</h1>
        <p className="text-sm text-gray-500 mt-0.5">Review and manage employee leave requests</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending', count: summary.pending, color: 'bg-yellow-50 text-yellow-700 border-yellow-100' },
          { label: 'Approved', count: summary.approved, color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
          { label: 'Rejected', count: summary.rejected, color: 'bg-red-50 text-red-700 border-red-100' },
        ].map(({ label, count, color }) => (
          <div key={label} className={`rounded-xl p-4 border ${color}`}>
            <p className="text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold mt-1">{count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-2">
          {(['all', 'pending', 'approved', 'rejected'] as const).map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border capitalize transition-colors ${filter === s ? 'bg-primary-600 text-white border-primary-600' : 'text-gray-500 border-gray-200 hover:border-primary-300'}`}>
              {s === 'all' ? 'All Requests' : s}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['Employee', 'Department', 'Leave Type', 'Duration', 'Days', 'Reason', 'Applied On', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3 text-left font-medium tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(req => (
                <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-gray-800">{req.employeeName}</td>
                  <td className="px-5 py-3 text-gray-600">{req.department}</td>
                  <td className="px-5 py-3">
                    <Badge label={leaveTypeLabel[req.leaveType]} variant="info" />
                  </td>
                  <td className="px-5 py-3 text-gray-600 whitespace-nowrap">{req.startDate} → {req.endDate}</td>
                  <td className="px-5 py-3 text-gray-600">{req.days}d</td>
                  <td className="px-5 py-3 text-gray-600 max-w-xs truncate">{req.reason}</td>
                  <td className="px-5 py-3 text-gray-600">{req.appliedOn}</td>
                  <td className="px-5 py-3">
                    <Badge label={statusConfig[req.status].label} variant={statusConfig[req.status].variant} />
                  </td>
                  <td className="px-5 py-3">
                    {req.status === 'pending' && (
                      <div className="flex gap-1">
                        <button onClick={() => updateStatus(req.id, 'approved')}
                          className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors" title="Approve">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={() => updateStatus(req.id, 'rejected')}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Reject">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-5 py-10 text-center text-gray-400">No leave requests found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
