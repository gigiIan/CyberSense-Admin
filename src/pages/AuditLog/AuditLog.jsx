import { useMemo, useState } from 'react'
import AuditHistory from './components/AuditHistory'
import AuditSummaryCards from './components/AuditSummaryCards'
import { auditActivities } from './data/auditLogData'
import {
  getFilteredAuditActivities,
  getPaginatedAuditActivities,
} from './utils/auditLogHelpers'

const PAGE_SIZE = 8

function AuditLog() {
  const [search, setSearch] = useState('')
  const [activityFilter, setActivityFilter] = useState('all')
  const [dateRange, setDateRange] = useState('All Time')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredActivities = useMemo(
    () =>
      getFilteredAuditActivities(
        auditActivities,
        search,
        activityFilter,
        dateRange,
      ),
    [search, activityFilter, dateRange],
  )
  const totalPages = Math.ceil(filteredActivities.length / PAGE_SIZE)
  const currentPageActivities = useMemo(
    () =>
      getPaginatedAuditActivities(
        filteredActivities,
        currentPage,
        PAGE_SIZE,
      ),
    [filteredActivities, currentPage],
  )

  const handleSearchChange = (value) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const handleActivityFilterChange = (value) => {
    setActivityFilter(value)
    setCurrentPage(1)
  }

  const handleDateRangeChange = (value) => {
    setDateRange(value)
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setSearch('')
    setActivityFilter('all')
    setDateRange('All Time')
    setCurrentPage(1)
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 bg-white px-6 py-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-[#121c2a]">
          Audit Log
        </h1>
        <p className="text-sm leading-[22px] text-[#43474e]">
          Monitor administrative activities and system management changes
          across CyberSense.
        </p>
      </header>

      <AuditSummaryCards />

      <AuditHistory
        activities={currentPageActivities}
        totalCount={filteredActivities.length}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        totalPages={totalPages}
        search={search}
        activityFilter={activityFilter}
        dateRange={dateRange}
        onSearchChange={handleSearchChange}
        onActivityFilterChange={handleActivityFilterChange}
        onDateRangeChange={handleDateRangeChange}
        onPageChange={setCurrentPage}
        onResetFilters={resetFilters}
      />

      <section className="flex items-start gap-4 rounded-xl bg-[#eff4ff] p-4">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#dee9fc] text-[#022448]">
          <span className="material-symbols-outlined text-[22px]">verified</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm leading-5 font-semibold text-[#121c2a]">
            Audit Log Integrity
          </span>
          <p className="mt-0.5 text-xs leading-[18px] text-[#505f7b]">
            Administrative activities are automatically recorded to maintain
            system accountability and security. Audit records cannot be modified
            or deleted through the administrator interface.
          </p>
        </div>
      </section>
    </div>
  )
}

export default AuditLog