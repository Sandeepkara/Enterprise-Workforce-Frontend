import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Clock,
  CalendarOff,
  DollarSign,
  BarChart3,
  Building2,
} from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/employees', label: 'Employees', icon: Users },
  { path: '/attendance', label: 'Attendance', icon: Clock },
  { path: '/leave', label: 'Leave Management', icon: CalendarOff },
  { path: '/payroll', label: 'Payroll', icon: DollarSign },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-primary-900 text-white flex flex-col shrink-0">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-primary-700">
        <Building2 className="w-7 h-7 text-primary-300" />
        <div>
          <p className="font-bold text-sm leading-tight">Enterprise</p>
          <p className="text-xs text-primary-300">Workforce Portal</p>
        </div>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-primary-200 hover:bg-primary-800 hover:text-white'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-6 py-4 border-t border-primary-700">
        <p className="text-xs text-primary-400">© 2026 Enterprise Corp</p>
      </div>
    </aside>
  )
}
