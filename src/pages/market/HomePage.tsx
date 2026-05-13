import { Button } from "@/components/ui/button/Button";
import { useGetCurrentRoundQuery } from "@/stores/api/predictionApiSlice";
import { usePredictionCountdown } from "@/hooks/usePredictionCountdown";
import { usePredictionActions } from "@/hooks/usePredictionActions";
import TradingChart from "@/components/market/TradingChart";

const HomePage = () => {
  const { data: currentRound, isLoading, isError, refetch } = useGetCurrentRoundQuery();

  const { formattedTime } = usePredictionCountdown({
    createdAt: currentRound?.createdAt,
    serverTime: currentRound?.serverTime,
    status: currentRound?.status,
  });

  const { handlePlaceBet, isBetting } = usePredictionActions({
    roundId: currentRound?.id,
  });

  if (isLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <div className="text-indigo-400 font-medium animate-pulse text-lg">
          Initializing Market Data...
        </div>
      </div>
    );
  }

  if (isError || !currentRound) {
    return (
      <div className="w-full h-96 flex flex-col items-center justify-center bg-red-500/10 rounded-2xl border border-red-500/30 gap-4">
        <div className="text-red-400 font-medium text-lg">Failed to connect to the prediction engine.</div>
        <Button variant="outline" onClick={() => void refetch()}>
          Retry Connection
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Timer & Round Info */}
      <div className="flex items-center justify-between bg-slate-800/60 p-6 rounded-2xl border border-slate-700 backdrop-blur-xl shadow-lg shadow-indigo-500/5">
        <div>
          <p className="text-slate-300 text-sm font-bold mb-1 uppercase tracking-widest opacity-80">
            Current Pair
          </p>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-black text-white tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              {currentRound.symbol}
            </h1>
            <span className={`px-2 py-0.5 text-xs font-black rounded-full border ${
              currentRound.status === 'VOTING' 
                ? 'bg-indigo-500/30 text-indigo-300 border-indigo-500/50' 
                : 'bg-amber-500/30 text-amber-300 border-amber-500/50'
            }`}>
              {currentRound.status}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-slate-300 text-sm font-black mb-1 uppercase tracking-widest opacity-80">
            {currentRound.status === 'VOTING' ? 'Voting Ends In' : 'Round Status'}
          </p>
          <div className="text-5xl font-mono font-black text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]">
            {formattedTime}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-6 items-stretch">
        <Button
          variant="danger"
          size="lg"
          disabled={currentRound.status !== 'VOTING' || isBetting}
          onClick={() => handlePlaceBet('DOWN')}
          className="flex flex-col gap-1 items-center justify-center h-48 rounded-2xl group relative overflow-hidden transition-all hover:scale-[1.02] active:scale-95 border-2 border-rose-500/50 bg-rose-500/20 shadow-lg shadow-rose-500/10"
        >
          <span className="text-4xl font-black tracking-widest group-hover:scale-110 transition-transform z-10 text-white">
            {isBetting ? "..." : "DOWN"}
          </span>
          <span className="text-sm font-bold opacity-90 z-10 text-red-100 bg-red-900/40 px-3 py-0.5 rounded-full">
            {currentRound.targetDown}
          </span>
          <div className="absolute inset-0 bg-red-600/30 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </Button>

        {/* OPEN PRICE Indicator - Dark Theme */}
        <div className="flex flex-col gap-2 items-center justify-center h-48 rounded-2xl border-2 border-slate-600 bg-slate-700/80 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-linear-to-b from-indigo-500/5 to-transparent pointer-events-none" />
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] z-10">Open Price</p>
          <span className="text-3xl font-mono font-black text-white z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
            {currentRound.openPrice}
          </span>
          <div className="mt-2 w-16 h-1.5 bg-indigo-500/40 rounded-full group-hover:w-24 group-hover:bg-indigo-400/60 transition-all duration-500 z-10" />
        </div>

        <Button
          variant="success"
          size="lg"
          disabled={currentRound.status !== 'VOTING' || isBetting}
          onClick={() => handlePlaceBet('UP')}
          className="flex flex-col gap-1 items-center justify-center h-48 rounded-2xl group relative overflow-hidden transition-all hover:scale-[1.02] active:scale-95 border-2 border-emerald-500/50 bg-emerald-500/20 shadow-lg shadow-emerald-500/10"
        >
          <span className="text-4xl font-black tracking-widest group-hover:scale-110 transition-transform z-10 text-white">
            {isBetting ? "..." : "UP"}
          </span>
          <span className="text-sm font-bold opacity-90 z-10 text-emerald-100 bg-emerald-900/40 px-3 py-0.5 rounded-full">
            {currentRound.targetUp}
          </span>
          <div className="absolute inset-0 bg-emerald-600/30 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </Button>
      </div>

      {/* TradingView Chart Component */}
      <div className="mt-8">
        <TradingChart 
          symbol={currentRound.symbol.replace("/", "")} 
          targets={{
            open: currentRound.openPrice,
            up: currentRound.targetUp,
            down: currentRound.targetDown
          }}
        />
      </div>
    </div>
  );
};

export default HomePage;
