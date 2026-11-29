import { Outlet } from 'react-router'
import AdminHeader from './AdminHeader'
import AdminSidebar from './AdminSidebar'

function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#f8f9ff] font-[Inter] text-[#121c2a]">
      <AdminSidebar />
      <AdminHeader />

      <main className="relative ml-64 min-h-screen bg-[#ffffff] pt-16">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
