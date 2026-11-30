import { useState } from 'react'
import { Outlet } from 'react-router'
import AdminHeader from './AdminHeader'
import AdminSidebar from './AdminSidebar'

function AdminLayout() {
  const [adminIdentity, setAdminIdentity] = useState({
    name: 'Admin Security',
    email: 'admin.security@cybersense.edu',
  })

  return (
    <div className="min-h-screen bg-[#f8f9ff] font-[Inter] text-[#121c2a]">
      <AdminSidebar />
      <AdminHeader name={adminIdentity.name} />

      <main className="relative ml-64 min-h-screen bg-[#ffffff] pt-16">
        <Outlet context={{ adminIdentity, setAdminIdentity }} />
      </main>
    </div>
  )
}

export default AdminLayout
