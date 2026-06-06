export default function Loading() {
  const pulse = 'animate-pulse rounded-2xl bg-white/[0.04]';

  return (
    <div className="min-h-screen bg-[#09090B] flex">
      {/* Sidebar skeleton */}
      <div className="hidden md:flex flex-col w-[240px] shrink-0 glass border-r border-white/[0.055] fixed inset-y-0 left-0 z-50">
        <div className="px-4 h-14 border-b border-white/[0.055] flex items-center gap-2">
          <div className={`w-6 h-6 ${pulse}`} />
          <div className={`h-3 w-20 ${pulse}`} />
        </div>
        <div className="flex-1 py-3 px-2 space-y-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5">
              <div className={`w-[17px] h-[17px] ${pulse}`} />
              <div className={`h-2.5 w-20 ${pulse}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Main skeleton — desktop */}
      <div className="hidden md:block flex-1 ml-[240px]">
        <div className="max-w-[1400px] mx-auto px-6 py-7">
          <div className="grid grid-cols-4 gap-4 auto-rows-min">
            <div className={`col-span-3 h-[200px] ${pulse}`} />
            <div className={`h-[200px] ${pulse}`} />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`h-[150px] ${pulse}`} />
            ))}
            <div className={`col-span-2 h-[190px] ${pulse}`} />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`h-[120px] ${pulse}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Main skeleton — mobile */}
      <div className="md:hidden flex-1 px-4 py-5 pb-24 space-y-4">
        <div className={`h-[200px] ${pulse}`} />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`h-[130px] ${pulse}`} />
        ))}
      </div>
    </div>
  );
}
