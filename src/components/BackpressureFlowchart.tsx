import { motion } from 'motion/react';
import { PlayCircle, ShieldCheck, Database, Ban, ClipboardList, CheckCircle2 } from 'lucide-react';

export default function BackpressureFlowchart() {
  const steps = [
    {
      icon: <PlayCircle className="w-5 h-5 text-indigo-400" />,
      title: "1. Incoming Ingress",
      description: "Client traffic hits the load balancers/gateways. Rate limits are evaluated before compute allocation.",
      pulse: "pulse-node-teal"
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-teal-400" />,
      title: "2. Capacity check",
      description: "Server monitors its current active threads. If active connections are below limits, requests pass.",
      pulse: "pulse-node-teal"
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      title: "3. Direct Accept",
      description: "Successful requests undergo processing, DB fetches, and are resolved within baseline delays.",
      pulse: "pulse-node-teal"
    },
    {
      icon: <Database className="w-5 h-5 text-amber-400" />,
      title: "4. Buffer Queue",
      description: "If capacity is fully saturated, extra requests store in an in-memory queue to absorb spikes.",
      pulse: "pulse-node-amber"
    },
    {
      icon: <Ban className="w-5 h-5 text-red-400" />,
      title: "5. Active Reject",
      description: "When the buffer saturation hits 100%, incoming requests drop immediately with a 503 status code.",
      pulse: "pulse-node-red"
    },
    {
      icon: <ClipboardList className="w-5 h-5 text-pink-400" />,
      title: "6. Telemetry Logs",
      description: "All processing statuses are indexed in real-time to alert site reliability engineers of congestion.",
      pulse: "pulse-node-teal"
    }
  ];

  return (
    <section id="how-it-works-section" className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900 scroll-mt-10">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
          How Backpressure Decisions Propagate
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base">
          An architectural pipeline of a protected server. Watch how requests are processed, buffered, or dropped under load.
        </p>
      </div>

      {/* Grid flowchart */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
        {steps.map((step, idx) => (
          <div key={idx} className="relative group">
            {/* Box container */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 transition-all duration-300 relative z-10 flex flex-col h-full"
            >
              {/* Pulsing indicator node */}
              <div className="flex justify-between items-center mb-4">
                <div className={`w-10 h-10 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-center ${step.pulse}`}>
                  {step.icon}
                </div>
                <span className="text-[10px] font-mono font-semibold text-slate-600 group-hover:text-teal-400/80 transition-colors">
                  DECISION BLOCK {idx + 1}
                </span>
              </div>

              <h3 className="font-display text-base font-bold text-slate-200 mb-2">{step.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed flex-1">{step.description}</p>
            </motion.div>

            {/* Connecting visual arrows/lines (desktop only) */}
            {idx < 5 && (
              <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-[2px] bg-slate-900 z-0 pointer-events-none group-hover:bg-slate-800 transition-colors">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-slate-900 group-hover:border-l-slate-800" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Explanatory summary text */}
      <div className="mt-12 bg-slate-900/10 border border-slate-900/60 p-6 rounded-2xl max-w-4xl mx-auto text-center">
        <p className="text-xs text-slate-400 leading-relaxed max-w-2xl mx-auto">
          <span className="text-teal-400 font-bold">Key Architectural Takeaway:</span> In an unprotected server, 
          unregulated traffic skips queue checks and floods thread workers directly, causing resource starvation. 
          Enabling **Backpressure with in-memory limits** guarantees that CPU load remains bounded, sacrificing 
          overflow packets to ensure 100% processing reliability for accepted connections.
        </p>
      </div>
    </section>
  );
}
