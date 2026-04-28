import { useState } from 'react'
import { Search } from 'lucide-react'
import Badge from '../components/Badge'
import { attendanceRecords } from '../data/mockData'
import type { AttendanceRecord } from '../types'

const statusConfig: Record<AttendanceRecord['status'], { label: string; variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  present: { label: 'Present', variant: 'success' },
  absent: { label: 'Absent', variant: 'danger' },
  late: { label: 'Late', variant: 'warning' },
  'half-day': { label: 'Half Day', variant: 'info' },
}

const summary = {
  present: attendanceRecords.filter(r => r.status === 'present').length,
  absent: attendanceRecords.filter(r => r.status === 'absent').length,
  late: attendanceRecords.filter(r => r.status === 'late').length,
  halfDay: attendanceRecords.filter(r => r.status === 'half-day').length,
}

export default function Attendance() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<AttendanceRecord['status'] | 'all'>('all')
  const today = new Date().toISOString().slice(0, 10)

  const filtered = attendanceRecords.filter(r => {
    const matchSearch = r.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      r.department.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || r.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
        <p className="text-sm text-gray-500 mt-0.5">Tracking for {today}</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Present', count: summary.present, color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
          { label: 'Absent', count: summary.absent, color: 'bg-red-50 text-red-700 border-red-100' },
          { label: 'Late', count: summary.late, color: 'bg-yellow-50 text-yellow-700 border-yellow-100' },
          { label: 'Half Day', count: summary.halfDay, color: 'bg-blue-50 text-blue-700 border-blue-100' },
        ].map(({ label, count, color }) => (
          <div key={label} className={`rounded-xl p-4 border ${color}`}>
            <p className="text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold mt-1">{count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or department..."
              className="outline-none text-sm text-gray-700 placeholder-gray-400 w-full" />
          </div>
          <div className="flex gap-2">
            {(['all', 'present', 'absent', 'late', 'half-day'] as const).map(s => (
              <button key={s} onClick={() => setFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${filter === s ? 'bg-primary-600 text-white border-primary-600' : 'text-gray-500 border-gray-200 hover:border-primary-300'}`}>
                {s === 'all' ? 'All' : statusConfig[s as AttendanceRecord['status']]?.label ?? s}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['Employee', 'Department', 'Date', 'Check In', 'Check Out', 'Hours', 'Status'].map(h => (
                  <th key={h} className="px-5 py-3 text-left font-medium tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(rec => (
                <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-gray-800">{rec.employeeName}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.department}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.date}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.checkIn}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.checkOut}</td>
                  <td className="px-5 py-3 text-gray-600">{rec.hours > 0 ? `${rec.hours}h` : '--'}</td>
                  <td className="px-5 py-3">
                    <Badge label={statusConfig[rec.status].label} variant={statusConfig[rec.status].variant} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-gray-400">No records found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
