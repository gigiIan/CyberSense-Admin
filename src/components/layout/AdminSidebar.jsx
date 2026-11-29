import { NavLink } from 'react-router'

const mainNavigation = [
  { to: '/admin/overview', icon: 'dashboard', label: 'Overview' },
  { to: '/admin/users', icon: 'group', label: 'Users' },
  { to: '/admin/behavior-analytics', icon: 'hub', label: 'Behavior Analytics' },
  { to: '/admin/questions', icon: 'help_center', label: 'Questions' },
  { to: '/admin/recommendations', icon: 'verified_user', label: 'Recommendations' },
  { to: '/admin/audit-log', icon: 'history', label: 'Audit Log' },
]

const accountNavigation = [
  { to: '/admin/profile', icon: 'manage_accounts', label: 'Admin Profile' },
  { to: '#', icon: 'logout', label: 'Log Out' },
]

function AdminSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-full w-64 flex-col justify-between bg-[#0B192C] text-white shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="flex flex-col">
        <div className="flex items-center gap-2 px-4 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a5f]">
            <span className="material-symbols-outlined text-[24px] text-[#d5e3ff]">
              shield
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-base leading-6 font-semibold tracking-tight text-white">
              CyberSense
            </span>
            <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#b7c7e7] uppercase">
              ADMIN PANEL
            </span>
          </div>
        </div>

        <div className="px-4 pt-4 pb-1">
          <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#8aa4cf] uppercase">
            MAIN NAVIGATION
          </span>
        </div>

        <nav className="flex flex-col gap-1 px-2">
          {mainNavigation.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-4 py-2 text-sm leading-5 transition-colors ${
                  isActive
                    ? 'bg-[#1e3a5f] font-semibold text-white'
                    : 'font-medium text-[#b7c7e7] hover:bg-[#1e3a5f] hover:text-white'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-1 p-2">
        <nav className="flex flex-col gap-1">
          {accountNavigation.map(({ to, icon, label }) => (
            <NavLink
              key={label}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-4 py-2 text-sm leading-5 transition-colors ${
                  to !== '#' && isActive
                    ? 'bg-[#1e3a5f] font-semibold text-white'
                    : 'font-medium text-[#b7c7e7] hover:bg-[#1e3a5f] hover:text-white'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}

export default AdminSidebar
