import { useEffect, useState } from 'react';
import { fetchServerMetrics } from '../services/api';
import { ServerMetrics } from '../types';
import { Activity, Clock, Database, Heart, Cpu } from 'lucide-react';

export default function PerformanceMetrics({ triggerUpdate }: { triggerUpdate: number }) {
  const [metrics, setMetrics] = useState<ServerMetrics | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Poll metrics continuously every 1.5 seconds to watch them decay or adapt live
  useEffect(() => {
    let active = true;

    async function loadMetrics() {
      try {
        const data = await fetchServerMetrics();
        if (active) {
          setMetrics(data);
          setError(null);
        }
      } catch (err: any) {
        if (active) setError(err.message);
      }
    }

    loadMetrics();
    const interval = setInterval(loadMetrics, 1500);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [triggerUpdate]);

  if (error) {
    return (
      <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 text-center text-xs text-red-400">
        Error loading server telemetry stream: {error}
      </div>
    );
  }

  // Baseline metrics if null
  const cpu = metrics?.cpuUtilization ?? 5.5;
  const memory = metrics?.memoryUsage ?? 42.1;
  const latency = metrics?.responseTime ?? 0;
  const queueUsage = metrics?.queueUsage ?? 0;
  const health = metrics?.serverHealth ?? 'HEALTHY';

  // SVG parameters for circular dials
  const radius = 36;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
          Real-Time Server Telemetry
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base">
          Polling the server's metrics layer in real-time. Watch metrics decay back to idle baselines once traffic surges settle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* CPU Dial */}
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex flex-col items-center justify-between h-[220px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Cpu className="w-3 h-3 text-teal-400" />
            CPU Utilization
          </span>
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r={radius} fill="transparent" stroke="#090d16" strokeWidth={strokeWidth} />
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="transparent"
                stroke={cpu >= 90 ? '#ef4444' : (cpu >= 70 ? '#f59e0b' : '#14b8a6')}
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={circumference - (circumference * cpu) / 100}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <span className="absolute font-mono text-base font-bold text-slate-200">{Math.round(cpu)}%</span>
          </div>
          <span className="text-[10px] text-slate-500 text-center">Processing thread pools workload</span>
        </div>

        {/* Memory Dial */}
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex flex-col items-center justify-between h-[220px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Database className="w-3 h-3 text-indigo-400" />
            RAM Allocation
          </span>
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r={radius} fill="transparent" stroke="#090d16" strokeWidth={strokeWidth} />
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="transparent"
                stroke={memory >= 85 ? '#ef4444' : (memory >= 65 ? '#f59e0b' : '#6366f1')}
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={circumference - (circumference * memory) / 100}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <span className="absolute font-mono text-base font-bold text-slate-200">{Math.round(memory)}%</span>
          </div>
          <span className="text-[10px] text-slate-500 text-center">In-memory queues & process RAM</span>
        </div>

        {/* Queue Saturation Dial */}
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex flex-col items-center justify-between h-[220px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Activity className="w-3 h-3 text-amber-400" />
            Queue Saturation
          </span>
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r={radius} fill="transparent" stroke="#090d16" strokeWidth={strokeWidth} />
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="transparent"
                stroke={queueUsage >= 80 ? '#ef4444' : (queueUsage >= 40 ? '#f59e0b' : '#f59e0b')}
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={circumference - (circumference * queueUsage) / 100}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <span className="absolute font-mono text-base font-bold text-slate-200">{Math.round(queueUsage)}%</span>
          </div>
          <span className="text-[10px] text-slate-500 text-center">Buffered backlog percentage</span>
        </div>

        {/* Server Health Card */}
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex flex-col items-center justify-between h-[220px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Heart className="w-3 h-3 text-rose-500" />
            System Pulse
          </span>
          <div className="flex flex-col items-center">
            <span className={`text-lg font-display font-black tracking-wider ${health === 'HEALTHY' ? 'text-emerald-400' : (health === 'WARNING' ? 'text-amber-400' : 'text-rose-500')}`}>
              {health}
            </span>
            <div className="flex gap-1.5 items-center mt-2">
              <span className="text-[10px] text-slate-500">Latency:</span>
              <span className="text-xs font-mono font-bold text-slate-300">{latency}ms</span>
            </div>
          </div>
          <span className="text-[10px] text-slate-500 text-center">Aggregate system health index</span>
        </div>
      </div>
    </section>
  );
}
