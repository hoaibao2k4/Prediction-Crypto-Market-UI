import { Table } from "@/components/ui/table/Table";
import { useBetHistory } from "@/hooks/useBetHistory";
import type { BetResponse } from "@/types/bet";
import { formatDate } from "@/utils/date";
import { Button } from "@/components/ui/button/Button";

const HistoryPage = () => {
  const { history, pagination, isLoading, isError, handlePageChange } = useBetHistory();

  if (isLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <div className="text-indigo-400 font-medium animate-pulse text-lg">
          Loading Betting History...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full h-96 flex flex-col items-center justify-center bg-red-500/5 rounded-2xl border border-red-500/20 gap-4">
        <div className="text-red-400 font-medium text-lg">Failed to load history data.</div>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Betting History</h1>
          <p className="text-slate-400 mt-1">Review your past predictions and outcomes.</p>
        </div>
      </div>

      <Table<BetResponse>
        data={history}
        columns={[
          {
            header: "Round ID",
            accessorKey: "roundId",
            cell: (row) => <span className="text-slate-400 font-mono">#{row.roundId}</span>,
          },
          {
            header: "Pair",
            accessorKey: "pairSymbol",
            cell: (row) => <span className="font-bold text-slate-200">{row.pairSymbol}</span>,
          },
          {
            header: "Your Bet",
            accessorKey: "prediction",
            cell: (row) => (
              <span
                className={
                  row.prediction === "UP" ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"
                }
              >
                {row.prediction}
              </span>
            ),
          },
          {
            header: "Result",
            accessorKey: "status",
            cell: (row) => {
              const statusStyles: Record<string, string> = {
                WIN: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                LOSE: "bg-rose-500/20 text-rose-400 border-rose-500/30",
                PENDING: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
                TIE: "bg-slate-500/20 text-slate-400 border-slate-500/30",
              };
              return (
                <span
                  className={`px-3 py-1 text-xs font-bold rounded border ${statusStyles[row.status]}`}
                >
                  {row.status}
                </span>
              );
            },
          },
          {
            header: "Date",
            accessorKey: "createdAt",
            cell: (row) => <span className="text-slate-500 text-sm">{formatDate(row.createdAt)}</span>,
          },
        ]}
      />

      {/* Pagination Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <p className="text-sm text-slate-400">
          Showing <span className="text-slate-200">{history.length}</span> results
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={pagination.currentPage === 0}
            onClick={() => handlePageChange(pagination.currentPage - 1)}
          >
            Previous
          </Button>
          <div className="flex items-center px-4 bg-slate-800/50 rounded-lg text-sm text-slate-300 font-medium">
            Page {pagination.currentPage + 1} of {pagination.totalPages || 1}
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={pagination.currentPage >= (pagination.totalPages - 1)}
            onClick={() => handlePageChange(pagination.currentPage + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
