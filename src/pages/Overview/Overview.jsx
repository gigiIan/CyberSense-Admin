import CategoryPerformance from './components/CategoryPerformance'
import MetricCards from './components/MetricCards'
import RecentAdminActivity from './components/RecentAdminActivity'
import RiskDistribution from './components/RiskDistribution'

function Overview() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 bg-white px-6 py-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-[#121c2a]">
          Overview
        </h1>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-base leading-6 font-semibold text-[#121c2a]">
            Welcome back, Administrator!
          </span>
          <span className="text-[#c4c6cf]">•</span>
          <span className="text-sm leading-[22px] text-[#505f7b]">
            Monitor cybersecurity awareness assessment activity and platform
            statistics.
          </span>
        </div>
      </header>

      <MetricCards />

      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        <RiskDistribution />
        <CategoryPerformance />
      </div>

      <RecentAdminActivity />
    </div>
  )
}

export default Overview
