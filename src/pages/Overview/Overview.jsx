import CategoryPerformance from './components/CategoryPerformance'
import MetricCards from './components/MetricCards'
import RecentAdminActivity from './components/RecentAdminActivity'
import RiskDistribution from './components/RiskDistribution'

function Overview() {
  return (
    <div className="w-full bg-[#f8f9ff] px-6">
      <div className="flex w-full flex-col pb-10">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-4 py-2">
          <div className="flex flex-col">
            <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-[#121c2a]">
              Overview
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-1">
              <span className="text-base leading-6 font-semibold text-[#121c2a]">
                Welcome back, Administrator!
              </span>
              <span className="text-[#c4c6cf]">•</span>
              <span className="text-sm leading-[22px] text-[#505f7b]">
                Monitor cybersecurity awareness assessment activity and
                platform statistics.
              </span>
            </div>
          </div>
        </header>

        <MetricCards />

        <div className="mb-6 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          <RiskDistribution />
          <CategoryPerformance />
        </div>

        <RecentAdminActivity />
      </div>
    </div>
  )
}

export default Overview
