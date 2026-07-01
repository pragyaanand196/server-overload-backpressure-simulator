import { motion } from 'motion/react';
import { Server, Zap, ArrowDown } from 'lucide-react';

interface HeroProps {
  onScrollToSimulator: () => void;
}

export default function Hero({ onScrollToSimulator }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center items-center px-6 py-20 bg-radial from-slate-900 via-slate-950 to-slate-950 border-b border-slate-900 overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl text-center z-10">
        {/* Animated Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-teal-400 text-xs font-medium mb-8"
        >
          <Zap className="w-3.5 h-3.5 fill-current text-teal-400" />
          <span>Interactive Architectural Simulation</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-slate-100 tracking-tight leading-[1.1] mb-6"
        >
          Simulate Server Overload <br className="hidden sm:inline" />
          and <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-400">Backpressure Handling</span>
        </motion.h1>

        {/* Hero Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto mb-10"
        >
          An interactive, high-fidelity engineering simulator demonstrating how web servers degrade under heavy loads, and how system protection patterns like throttling, rate limiting, and queues maintain application stability.
        </motion.p>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            id="run-simulation-hero-btn"
            onClick={onScrollToSimulator}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold shadow-lg shadow-teal-500/20 transition-all duration-200 cursor-pointer text-sm"
          >
            <Server className="w-4 h-4" />
            Launch Simulation Engine
          </button>
          
          <button 
            id="how-it-works-hero-btn"
            onClick={() => {
              const el = document.getElementById('how-it-works-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 hover:bg-slate-850 transition-all duration-200 cursor-pointer text-sm"
          >
            Explore Core Concepts
          </button>
        </motion.div>
      </div>

      {/* Floating indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 cursor-pointer text-slate-500 hover:text-slate-300 flex flex-col items-center gap-1.5 text-xs font-medium uppercase tracking-widest z-10"
        onClick={() => {
          const el = document.getElementById('project-overview-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span>Scroll Down</span>
        <ArrowDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
