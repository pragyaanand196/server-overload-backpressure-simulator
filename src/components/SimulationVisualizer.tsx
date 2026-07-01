import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Server, Database, Ban, ShieldCheck, PlayCircle } from 'lucide-react';
import { SimulationResult } from '../types';

interface SimulationVisualizerProps {
  currentResult: SimulationResult | null;
}

interface Particle {
  id: number;
  type: 'accepted' | 'queued' | 'rejected' | 'rate-limited';
  delay: number;
  yOffset: number; // random variation to disperse flows vertically
}

export default function SimulationVisualizer({ currentResult }: SimulationVisualizerProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdCounter = useRef(0);

  // Read state metrics
  const acceptedCount = currentResult?.accepted ?? 0;
  const queuedCount = currentResult?.queued ?? 0;
  const rejectedCount = currentResult?.rejected ?? 0;
  const rateLimitedCount = currentResult?.rateLimitedRequests ?? 0;
  const capacity = currentResult?.capacity ?? 100;
  const queueUsage = currentResult?.queueUsage ?? 0;
  const overloaded = currentResult?.overloaded ?? false;

  // Dynamically spawn particles over time based on the latest metrics
  useEffect(() => {
    // If no simulation has run, spawn a few baseline green particles for visualization
    const active = currentResult !== null;
    const acceptRate = active ? acceptedCount : 20;
    const queueRate = active ? queuedCount : 0;
    const rejectRate = active ? (rejectedCount - rateLimitedCount) : 0;
    const limitRate = active ? rateLimitedCount : 0;

    const totalRate = acceptRate + queueRate + rejectRate + limitRate;
    if (totalRate === 0) return;

    // Calculate spawning intervals proportional to rates (scaled down to prevent DOM pollution)
    const intervalTime = Math.max(120, 2000 / Math.min(50, totalRate));

    const spawner = setInterval(() => {
      // Pick a random particle type to spawn based on weighted ratios
      const rand = Math.random() * totalRate;
      let selectedType: Particle['type'] = 'accepted';

      if (rand < acceptRate) {
        selectedType = 'accepted';
      } else if (rand < acceptRate + queueRate) {
        selectedType = 'queued';
      } else if (rand < acceptRate + queueRate + rejectRate) {
        selectedType = 'rejected';
      } else {
        selectedType = 'rate-limited';
      }

      const newParticle: Particle = {
        id: particleIdCounter.current++,
        type: selectedType,
        delay: 0,
        yOffset: Math.random() * 40 - 20 // disperse flow
      };

      setParticles((prev) => {
        // Keep active particles array at a manageable size (max 35)
        const activeOnly = prev.slice(-30);
        return [...activeOnly, newParticle];
      });
    }, intervalTime);

    return () => clearInterval(spawner);
  }, [currentResult, acceptedCount, queuedCount, rejectedCount, rateLimitedCount]);

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 relative overflow-hidden h-[340px] flex flex-col justify-between">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center z-10">
        <div>
          <h3 className="font-display text-sm font-bold text-slate-200">Live Traffic Flow Visualizer</h3>
          <p className="text-[10px] text-slate-400">Continuous model of processed, buffered, and dropped workloads</p>
        </div>
        {overloaded ? (
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-red-950 text-red-400 border border-red-900/60 animate-pulse">
            OVERLOAD ACTIVE
          </span>
        ) : (
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-950 text-teal-400 border border-teal-900/40">
            SYSTEM PROTECTED
          </span>
        )}
      </div>

      {/* Animation Stage */}
      <div className="relative flex-1 flex items-center justify-between px-10 my-4">
        {/* Left Stage: Ingestion Port */}
        <div className="flex flex-col items-center gap-1.5 z-10">
          <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
            <PlayCircle className="w-6 h-6 text-indigo-400" />
          </div>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Ingress</span>
        </div>

        {/* Path Lines */}
        <div className="absolute left-[88px] right-[88px] top-1/2 -translate-y-1/2 h-[2px] bg-slate-900" />

        {/* Rate Limiter Gate (Middle Left) */}
        <div className="absolute left-[30%] top-[30%] -translate-y-1/2 z-10 flex flex-col items-center">
          <div className={`w-8 h-8 rounded-lg bg-slate-950 border flex items-center justify-center ${rateLimitedCount > 0 ? 'border-red-500 text-red-400 pulse-node-red' : 'border-teal-500/40 text-teal-400'}`}>
            <Ban className="w-4 h-4" />
          </div>
          <span className="text-[8px] text-slate-500 font-medium mt-1">Rate Limit</span>
        </div>

        {/* Buffer Queue Container (Top Middle Right) */}
        {(currentResult === null || currentResult.queueUsage !== undefined) && (
          <div className="absolute left-[58%] top-[25%] -translate-y-1/2 z-10 flex flex-col items-center">
            <div className={`w-10 h-10 rounded-lg bg-slate-950 border flex items-center justify-center transition-colors ${queueUsage > 0 ? (queueUsage > 80 ? 'border-red-500 text-red-400 pulse-node-red' : 'border-amber-500 text-amber-400 pulse-node-amber') : 'border-slate-800 text-slate-400'}`}>
              <Database className="w-5 h-5" />
            </div>
            <span className="text-[8px] text-slate-500 font-medium mt-1">Queue ({Math.round(queueUsage)}%)</span>
          </div>
        )}

        {/* Main Server Processing Node (Right Stage) */}
        <div className="flex flex-col items-center gap-1.5 z-10">
          <div className={`w-14 h-14 rounded-xl bg-slate-950 border flex items-center justify-center transition-colors ${overloaded ? 'border-red-500 text-red-400 pulse-node-red' : 'border-teal-500 text-teal-400 pulse-node-teal'}`}>
            <Server className="w-7 h-7" />
          </div>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Server CPU</span>
        </div>

        {/* Dynamic Flying Particles */}
        <AnimatePresence>
          {particles.map((p) => {
            // Determine animation path and color based on particle type
            let color = 'bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.6)]';
            let finalX = 'calc(100% - 130px)';
            let finalY = `${p.yOffset}px`;
            let duration = 2.0;

            if (p.type === 'rejected') {
              color = 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]';
              finalX = '40%'; // stops at the capacity check
              finalY = '120px'; // drops down
              duration = 1.4;
            } else if (p.type === 'rate-limited') {
              color = 'bg-rose-600 shadow-[0_0_8px_rgba(225,29,72,0.6)]';
              finalX = '30%'; // stops early at Rate limit
              finalY = '120px'; // drops down
              duration = 1.2;
            } else if (p.type === 'queued') {
              color = 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.6)]';
              finalX = '58%'; // stays at queue
              finalY = '-40px'; // goes up to queue box
              duration = 1.6;
            }

            return (
              <motion.div
                key={p.id}
                initial={{ x: '10px', y: '0px', opacity: 0 }}
                animate={{
                  x: finalX,
                  y: finalY,
                  opacity: [0, 1, 1, p.type === 'queued' ? 0.8 : 0]
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration, ease: "easeInOut" }}
                className={`absolute left-[54px] w-2.5 h-2.5 rounded-full z-20 ${color}`}
              />
            );
          })}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-4 gap-2 border-t border-slate-950 pt-3 z-10 text-[10px]">
        <div className="flex items-center gap-1.5 justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-teal-400 shadow-[0_0_6px_rgba(45,212,191,0.5)]" />
          <span className="text-slate-400 font-medium">Accepted (OK)</span>
        </div>
        {(currentResult === null || currentResult.queueUsage !== undefined) && (
          <div className="flex items-center gap-1.5 justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.5)]" />
            <span className="text-slate-400 font-medium">Buffered (Queued)</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(239,68,68,0.5)]" />
          <span className="text-slate-400 font-medium">Overload Drop</span>
        </div>
        <div className="flex items-center gap-1.5 justify-center col-span-1">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-700 shadow-[0_0_6px_rgba(225,29,72,0.5)]" />
          <span className="text-slate-400 font-medium">Rate Limited</span>
        </div>
      </div>
    </div>
  );
}
