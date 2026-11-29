
import { Navigate, Route, Routes } from 'react-router'
import AdminLayout from './components/layout/AdminLayout'
import Overview from './pages/Overview/Overview'

function App() {
  return (
    <Routes>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route
          path="*"
          element={
            <section className="mx-auto w-full max-w-[1280px] px-6 py-10">
              <h1 className="text-2xl font-semibold tracking-tight text-[#121c2a]">
                Page not migrated yet
              </h1>
            </section>
          }
        />
      </Route>
    </Routes>
  )
}

export default App
