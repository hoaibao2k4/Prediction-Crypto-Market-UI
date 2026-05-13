import { useBinanceChart } from "@/hooks/useBinanceChart";
import type { TradingChartProps } from "@/types";

const TradingChart = ({ symbol, targets }: TradingChartProps) => {
  const containerId = "tv-chart-container";
  
  const { isLoading, error, isRealtimeConnected } = useBinanceChart({
    containerId,
    symbol,
    targets,
  });

  return (
    <div className="w-full h-[450px] bg-dark-card rounded-2xl border border-slate-800 relative overflow-hidden shadow-xl">
      <div id={containerId} className="w-full h-full" />
      <div className="absolute top-3 right-3 z-20 flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-slate-300">
        <span
          className={
            isRealtimeConnected ? "h-2 w-2 rounded-full bg-emerald-400" : "h-2 w-2 rounded-full bg-amber-400"
          }
        />
        {isRealtimeConnected ? "Live" : "Connecting"}
      </div>
      {(isLoading || error) && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/70 text-sm font-semibold text-slate-300">
          {error ?? "Loading market data..."}
        </div>
      )}
      
      {/* Overlay gradient for aesthetics */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default TradingChart;
