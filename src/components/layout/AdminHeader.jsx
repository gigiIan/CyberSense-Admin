import { NavLink } from 'react-router'
import { getAdminInitials } from '../../utils/adminIdentity'

function AdminHeader({ name }) {
  return (
    <header className="fixed top-0 right-0 left-64 z-40 flex h-16 items-center justify-between bg-[#ffffff]/90 px-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="flex items-center gap-1 text-xs leading-4 font-medium tracking-[0.01em] text-[#43474e]">
        <span className="material-symbols-outlined text-[20px] text-[#022448]">
          shield
        </span>
        <span className="text-[#74777f]">/</span>
        <span className="text-sm leading-5 font-semibold text-[#121c2a]">
          CyberSense Admin Portal
        </span>
      </div>

      <NavLink
        to="/admin/profile"
        title="Admin Profile"
        aria-label="Buka Admin Profile"
        className="flex cursor-pointer items-center gap-3 rounded-full transition-opacity hover:opacity-80"
      >
        <span className="text-sm leading-tight font-semibold text-slate-800">
          {name}
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0d1f38] text-xs font-semibold text-white ring-2 ring-slate-100">
          {getAdminInitials(name)}
        </div>
      </NavLink>
    </header>
  )
}

export default AdminHeader
