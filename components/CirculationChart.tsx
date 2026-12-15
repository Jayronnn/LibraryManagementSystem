import { WEEKLY_CIRCULATION, WORKSPACE_META } from "@/data/libraryDashboard";

const Y_TICKS = [40, 30, 20, 10, 0];
const MAX_VALUE = 40;

export function CirculationChart() {
  return (
    <section className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            {WORKSPACE_META.chartTitle}
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-400">
            {WORKSPACE_META.chartRange}
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {WORKSPACE_META.chartBadge}
        </span>
      </div>

      <div className="mt-5 flex gap-3">
        <div className="flex h-40 flex-col justify-between pb-5 text-[10px] tabular-nums text-slate-400">
          {Y_TICKS.map((tick) => (
            <span key={tick}>{tick === 0 ? "" : tick}</span>
          ))}
        </div>

        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-x-0 top-0 flex h-35 flex-col justify-between">
            {[40, 30, 20, 10, 0].map((line) => (
              <div
                key={line}
                className="w-full border-b border-dashed border-slate-100"
              />
            ))}
          </div>

          <div className="relative z-10 grid h-40 grid-cols-5 items-end gap-2 pt-2">
            {WEEKLY_CIRCULATION.map((item) => {
              const checkoutPct = Math.min(
                100,
                Math.round((item.checkouts / MAX_VALUE) * 100)
              );
              const returnPct = Math.min(
                100,
                Math.round((item.returns / MAX_VALUE) * 100)
              );

              return (
                <div
                  key={item.day}
                  className="flex h-full flex-col items-center justify-end"
                >
                  <div className="flex h-35 w-full items-end justify-center gap-1.5">
                    <div
                      title={`${item.day} Checkouts: ${item.checkouts}`}
                      style={{ height: `${checkoutPct}%` }}
                      className="w-3.5 rounded-t-[3px] bg-[#167C64] transition-all"
                    />
                    <div
                      title={`${item.day} Returns: ${item.returns}`}
                      style={{ height: `${returnPct}%` }}
                      className="w-3.5 rounded-t-[3px] bg-[#9FD4C4] transition-all"
                    />
                  </div>
                  <span className="mt-2 text-[11px] font-medium text-slate-500">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#167C64]" />
          Checkouts
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#9FD4C4]" />
          Returns
        </span>
      </div>
    </section>
  );
}
