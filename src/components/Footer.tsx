import { ShieldAlert, Server } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand/Title */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-950 border border-teal-900 flex items-center justify-center">
            <Server className="w-4 h-4 text-teal-400" />
          </div>
          <div>
            <span className="font-display font-bold text-sm tracking-tight text-slate-200 block">
              Backpressure Simulation Lab
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Systems & Network Protection Engineering
            </span>
          </div>
        </div>

        {/* Informative text */}
        <p className="text-center md:text-right text-[11px] text-slate-500 max-w-md leading-relaxed">
          Educational simulation of traffic-shaping queues, load-shedding thresholds, and token rate limits in modern distributed architectures. Made for software engineers and SRE candidates.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="text-[10px] text-slate-600 font-medium">
          &copy; {new Date().getFullYear()} Backpressure Simulation. Open-Source Educational Tool.
        </span>
        <div className="flex gap-4 text-[10px] text-slate-600 font-medium">
          <a href="#project-overview-section" className="hover:text-slate-400 transition-colors">Architectural Overview</a>
          <a href="#how-it-works-section" className="hover:text-slate-400 transition-colors">How it Works</a>
        </div>
      </div>
    </footer>
  );
}
