import { motion } from 'motion/react';
import { 
  Flame, 
  RefreshCw, 
  Ban, 
  Sliders, 
  GitBranch, 
  Calendar, 
  Heart, 
  Maximize, 
  ShieldCheck, 
  Activity 
} from 'lucide-react';

export default function KeyConcepts() {
  const concepts = [
    {
      icon: <Flame className="w-5 h-5 text-red-400" />,
      title: "Server Overload",
      description: "Triggered when thread workers, databases, or connection pools exceed operational limits, leading to packet queuing and high-latency cascades."
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-teal-400" />,
      title: "Backpressure",
      description: "An architectural feedback control loop propagating resource starvation bounds downstream to instruct consumers to throttle ingestion rates."
    },
    {
      icon: <Ban className="w-5 h-5 text-indigo-400" />,
      title: "Rate Limiting",
      description: "Static policies (e.g., token bucket) defining the maximum number of request arrivals permitted per sliding time window."
    },
    {
      icon: <Sliders className="w-5 h-5 text-emerald-400" />,
      title: "Traffic Shaping",
      description: "Smooths traffic spikes by delaying and distributing bursts of packets evenly over time rather than dropping them immediately."
    },
    {
      icon: <GitBranch className="w-5 h-5 text-purple-400" />,
      title: "Load Balancing",
      description: "Routes ingress requests evenly across clusters of compute units (Round Robin, Least Connections) to prevent localized hotspots."
    },
    {
      icon: <Calendar className="w-5 h-5 text-pink-400" />,
      title: "Scheduling",
      description: "Controls the queue dispatch policy (FIFO, LIFO, or Weighted Fair Queuing) to process prioritized transactions first."
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      title: "Reliability",
      description: "The percentage probability that a system performs its required functions under specified conditions without failures."
    },
    {
      icon: <Maximize className="w-5 h-5 text-blue-400" />,
      title: "Scalability",
      description: "The capability of a system to handle expanding workloads gracefully by adding hardware (vertical) or nodes (horizontal)."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-orange-400" />,
      title: "Fault Tolerance",
      description: "The property that enables a system to continue operating properly in the event of the failure of one or more components."
    },
    {
      icon: <Activity className="w-5 h-5 text-cyan-400" />,
      title: "Circuit Breaker",
      description: "Monitors downstream request failure ratios. If failures spike, it 'trips' the breaker, immediately failing queries to prevent complete system lockups."
    }
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900 bg-slate-950">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
          Architectural Glossary & Core Concepts
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base">
          A professional reference guide for site reliability engineers (SRE) and backend system designers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {concepts.map((concept, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="p-5 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 transition-all duration-250 flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-center mb-3">
                {concept.icon}
              </div>
              <h3 className="font-display text-sm font-bold text-slate-200 mb-1.5">{concept.title}</h3>
              <p className="text-slate-400 text-[11px] leading-relaxed">{concept.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
