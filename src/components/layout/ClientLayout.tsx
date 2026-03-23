import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '../../lib/utils'

export default function ClientLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-semibold text-gray-900 text-lg">VetScheduler</span>
          <nav className="flex gap-4">
            <NavLink
              to="/book"
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors',
                  isActive ? 'text-indigo-700' : 'text-gray-600 hover:text-gray-900',
                )
              }
            >
              Book Appointment
            </NavLink>
            <NavLink
              to="/appointments"
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors',
                  isActive ? 'text-indigo-700' : 'text-gray-600 hover:text-gray-900',
                )
              }
            >
              My Appointments
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
