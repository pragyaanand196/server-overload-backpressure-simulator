import { Server, ThumbsUp, Database, Flame, Clock, Heart, ShieldAlert } from 'lucide-react';
import { SimulationResult } from '../types';

interface ResultsDashboardProps {
  result: SimulationResult | null;
}

export default function ResultsDashboard({ result }: ResultsDashboardProps) {
  if (!result) {
    return (
      <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-8 flex flex-col justify-center items-center text-center h-full min-h-[350px]">
        <div className="w-16 h-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mb-4 animate-pulse">
          <Server className="w-8 h-8" />
        </div>
        <h3 className="font-display text-base font-bold text-slate-300">Awaiting Simulation Execution</h3>
        <p className="text-slate-500 text-xs max-w-sm mt-1">
          Adjust the parameters on the configuration panel and click the "Run Simulation" button to generate server processing load telemetry.
        </p>
      </div>
    );
  }

  const {
    incomingRequests,
    capacity,
    accepted,
    queued,
    rejected,
    serverUtilization,
    queueUsage,
    overloaded,
    processingTime,
    responseStatus,
    rateLimitedRequests
  } = result;

  // Compute percentage ratios for the Pie chart representation
  const totalProcessed = accepted + queued + rejected;
  const acceptedRatio = totalProcessed > 0 ? (accepted / totalProcessed) : 0;
  const queuedRatio = totalProcessed > 0 ? (queued / totalProcessed) : 0;
  const rejectedRatio = totalProcessed > 0 ? (rejected / totalProcessed) : 0;

  // Custom SVG Pie Chart calculations (using stroke-dasharray)
  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  const acceptedStroke = circumference * acceptedRatio;
  const queuedStroke = circumference * queuedRatio;
  const rejectedStroke = circumference * rejectedRatio;

  const acceptedOffset = circumference;
  const queuedOffset = circumference - acceptedStroke;
  const rejectedOffset = circumference - acceptedStroke - queuedStroke;

  // Determine Server Health Label and styling
  let healthLabel = 'HEALTHY';
  let healthColorClass = 'text-emerald-400 bg-emerald-950/40 border-emerald-900/60';
  let statusBannerClass = 'bg-teal-950/20 border-teal-900/30 text-teal-400';
  
  if (overloaded) {
    healthLabel = 'OVERLOADED';
    healthColorClass = 'text-red-400 bg-red-950/40 border-red-900/60 animate-pulse';
    statusBannerClass = 'bg-red-950/20 border-red-900/30 text-red-400';
  } else if (serverUtilization >= 75 || queueUsage >= 50) {
    healthLabel = 'WARNING';
    healthColorClass = 'text-amber-400 bg-amber-950/40 border-amber-900/60';
    statusBannerClass = 'bg-amber-950/20 border-amber-900/30 text-amber-400';
  }

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-6">
      {/* Top Banner Status */}
      <div className={`p-4 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${statusBannerClass}`}>
        <div className="flex gap-3 items-center">
          <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
            {overloaded ? <ShieldAlert className="w-5 h-5 text-red-400" /> : <ThumbsUp className="w-5 h-5 text-teal-400" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm tracking-tight text-slate-100">Response Status: {responseStatus}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${healthColorClass}`}>
                {healthLabel}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {overloaded 
                ? 'Server is dropping and buffer queue is experiencing excessive capacity backpressure.' 
                : 'All traffic handles successfully inside operating limits or is neatly queued.'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="block text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Simulated Latency</span>
          <span className="font-mono text-xl font-bold text-slate-200">{processingTime}ms</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Incoming */}
        <div className="bg-slate-950 border border-slate-900/60 p-4 rounded-xl">
          <div className="flex justify-between items-center text-slate-500 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider">Total Traffic</span>
            <Flame className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="font-mono text-2xl font-bold text-slate-100">{incomingRequests}</span>
          <span className="text-[9px] text-slate-500 block mt-0.5">Requests per second</span>
        </div>

        {/* Accepted (Success) */}
        <div className="bg-slate-950 border border-slate-900/60 p-4 rounded-xl">
          <div className="flex justify-between items-center text-slate-500 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider">Accepted</span>
            <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <span className="font-mono text-2xl font-bold text-emerald-400">{accepted}</span>
          <span className="text-[9px] text-slate-500 block mt-0.5">{Math.round((accepted / Math.max(1, incomingRequests)) * 100)}% of requests</span>
        </div>

        {/* Queued (Backpressure buffer) */}
        <div className="bg-slate-950 border border-slate-900/60 p-4 rounded-xl">
          <div className="flex justify-between items-center text-slate-500 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider">Queued</span>
            <Database className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <span className="font-mono text-2xl font-bold text-amber-400">{queued}</span>
          <span className="text-[9px] text-slate-500 block mt-0.5">{Math.round((queued / Math.max(1, incomingRequests)) * 100)}% buffered</span>
        </div>

        {/* Dropped / Rejected */}
        <div className="bg-slate-950 border border-slate-900/60 p-4 rounded-xl">
          <div className="flex justify-between items-center text-slate-500 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider">Dropped</span>
            <Flame className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <span className="font-mono text-2xl font-bold text-rose-500">{rejected}</span>
          <span className="text-[9px] text-slate-500 block mt-0.5">{rateLimitedRequests > 0 ? `${rateLimitedRequests} rate limited` : 'All due to queue saturation'}</span>
        </div>
      </div>

      {/* Progress Bars & Chart Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side: Progress Slices */}
        <div className="space-y-4 justify-center flex flex-col">
          {/* CPU / Active Utilization */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-400 font-medium">Server Capacity Utilization</span>
              <span className={`font-mono font-bold ${serverUtilization >= 90 ? 'text-red-400' : (serverUtilization >= 70 ? 'text-amber-400' : 'text-teal-400')}`}>
                {serverUtilization}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
              <div
                className={`h-full rounded-full transition-all duration-500 ${serverUtilization >= 90 ? 'bg-red-500' : (serverUtilization >= 70 ? 'bg-amber-500' : 'bg-teal-500')}`}
                style={{ width: `${serverUtilization}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 block mt-1.5">
              Active connections consuming current worker capacity ({accepted} / {capacity} processed)
            </span>
          </div>

          {/* Queue Usage */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-400 font-medium">Buffer Queue Usage</span>
              <span className={`font-mono font-bold ${queueUsage >= 80 ? 'text-red-400' : (queueUsage >= 40 ? 'text-amber-400' : 'text-indigo-400')}`}>
                {queueUsage}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
              <div
                className={`h-full rounded-full transition-all duration-500 ${queueUsage >= 80 ? 'bg-red-500' : (queueUsage >= 40 ? 'bg-amber-500' : 'bg-indigo-500')}`}
                style={{ width: `${queueUsage}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 block mt-1.5">
              In-memory request queue slots saturated ({queued} in queue)
            </span>
          </div>
        </div>

        {/* Right Side: Graphic Distribution Charts */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-900/40 flex flex-col sm:flex-row items-center justify-around gap-4">
          
          {/* Custom SVG Circular Pie Chart */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            {totalProcessed === 0 ? (
              <div className="text-xs text-slate-500 font-medium">No load</div>
            ) : (
              <>
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  {/* Background Circle */}
                  <circle cx="60" cy="60" r={radius} fill="transparent" stroke="#090d16" strokeWidth="12" />
                  
                  {/* Accepted Circle */}
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="transparent"
                    stroke="#14b8a6"
                    strokeWidth="12"
                    strokeDasharray={`${acceptedStroke} ${circumference}`}
                    strokeDashoffset={acceptedOffset}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                  
                  {/* Queued Circle */}
                  {queued > 0 && (
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="transparent"
                      stroke="#f59e0b"
                      strokeWidth="12"
                      strokeDasharray={`${queuedStroke} ${circumference}`}
                      strokeDashoffset={queuedOffset}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  )}

                  {/* Rejected Circle */}
                  {rejected > 0 && (
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="transparent"
                      stroke="#ef4444"
                      strokeWidth="12"
                      strokeDasharray={`${rejectedStroke} ${circumference}`}
                      strokeDashoffset={rejectedOffset}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  )}
                </svg>
                {/* Center Core */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Processed</span>
                  <span className="font-mono text-base font-bold text-slate-200">{totalProcessed}</span>
                </div>
              </>
            )}
          </div>

          {/* Chart Legend list */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded bg-teal-500" />
              <span className="text-slate-400 font-medium">Accepted:</span>
              <span className="font-mono font-bold text-slate-200">{accepted}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded bg-amber-500" />
              <span className="text-slate-400 font-medium">Queued:</span>
              <span className="font-mono font-bold text-slate-200">{queued}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded bg-red-500" />
              <span className="text-slate-400 font-medium">Rejected:</span>
              <span className="font-mono font-bold text-slate-200">{rejected}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
