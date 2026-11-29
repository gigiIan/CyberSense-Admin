import { Outlet } from 'react-router'
import AdminHeader from './AdminHeader'
import AdminSidebar from './AdminSidebar'

function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f8f9ff] font-[Inter] text-[#121c2a]">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <AdminSidebar />
      <AdminHeader />

      <main className="ml-64 h-screen overflow-y-auto bg-white pt-16">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}

export default AdminLayout
