import { useEffect, useState } from 'react';
import { fetchSimulationLogs, clearSimulationLogs } from '../services/api';
import { LogEntry } from '../types';
import { Terminal, Trash2, ArrowRight } from 'lucide-react';

export default function SimulationLogs({ triggerUpdate }: { triggerUpdate: number }) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function loadLogs() {
    try {
      const data = await fetchSimulationLogs();
      setLogs(data);
    } catch (err: any) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadLogs();
  }, [triggerUpdate]);

  const handleClear = async () => {
    try {
      await clearSimulationLogs();
      setLogs([]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-display text-sm font-bold text-slate-200 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-teal-400" />
            Simulator Logs & Audit Trails
          </h3>
          <p className="text-[10px] text-slate-500">Live index of in-memory simulation runs and status outputs</p>
        </div>
        {logs.length > 0 && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-900/40 text-[10px] uppercase tracking-wider font-bold cursor-pointer transition-colors"
          >
            <Trash2 className="w-3 h-3" />
            Clear Logs
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-400 bg-red-950/20 p-3 rounded-lg border border-red-900/40 mb-4">{error}</p>
      )}

      {logs.length === 0 ? (
        <div className="border border-slate-900 border-dashed rounded-xl p-8 text-center text-xs text-slate-500">
          No logs captured. Run the simulation engine to generate telemetry logs.
        </div>
      ) : (
        <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
          {logs.map((log) => {
            // Pick badge colors for different statuses
            let badgeColor = 'text-teal-400 border-teal-900 bg-teal-950/40';
            if (log.result.responseStatus.includes('OVERLOADED')) {
              badgeColor = 'text-amber-400 border-amber-900 bg-amber-950/40';
            } else if (log.result.responseStatus === 'SERVICE_UNAVAILABLE') {
              badgeColor = 'text-red-400 border-red-900 bg-red-950/40';
            }

            return (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-slate-800 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs"
              >
                {/* Left Side Metadata */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-slate-500 font-bold">{log.id}</span>
                    <span className="font-mono text-[10px] text-slate-600">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className={`px-1.5 py-0.5 rounded-[4px] border font-mono text-[9px] font-bold ${badgeColor}`}>
                      {log.result.responseStatus}
                    </span>
                  </div>
                  {/* Summary trace */}
                  <span className="text-[11px] text-slate-400">
                    Incoming: <strong className="text-slate-300 font-bold">{log.input.incomingRequests} RPS</strong> | Capacity: <strong className="text-slate-300 font-bold">{log.input.capacity} RPS</strong>
                  </span>
                </div>

                {/* Right Side Outcomes */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5 text-[10px] font-mono text-slate-400">
                    <span>Acc: <strong className="text-emerald-400 font-bold">{log.result.accepted}</strong></span>
                    <span>Q'd: <strong className="text-amber-400 font-bold">{log.result.queued}</strong></span>
                    <span>Rej: <strong className="text-red-400 font-bold">{log.result.rejected}</strong></span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden sm:block" />
                  <div className="flex gap-1.5 text-[9px] font-mono font-semibold">
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">CPU: {Math.round(log.systemState.cpu)}%</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">RAM: {Math.round(log.systemState.memory)}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
