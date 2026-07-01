import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Gauge, 
  Sliders, 
  Hammer, 
  HeartPulse, 
  Shuffle, 
  Database, 
  CalendarClock, 
  Lock 
} from 'lucide-react';

export default function LearningObjectives() {
  const objectives = [
    {
      title: "Backpressure Feedback",
      icon: <ShieldAlert className="w-5 h-5 text-teal-400" />,
      description: "Understand downstream to upstream propagation of congestion and flow-control limits."
    },
    {
      title: "Rate Limiting",
      icon: <Gauge className="w-5 h-5 text-indigo-400" />,
      description: "Explore fixed-window or token-bucket approaches to capping input volumes."
    },
    {
      title: "Traffic Control",
      icon: <Sliders className="w-5 h-5 text-emerald-400" />,
      description: "Regulate packet flow speeds and shaping distributions to manage throughput."
    },
    {
      title: "Request Throttling",
      icon: <Hammer className="w-5 h-5 text-amber-400" />,
      description: "Apply intentional delays or rejections to prevent complete server starvation."
    },
    {
      title: "Reliability Engineering",
      icon: <HeartPulse className="w-5 h-5 text-red-400" />,
      description: "Enforce uptime standards and failover policies to build self-healing pipelines."
    },
    {
      title: "Load Balancing",
      icon: <Shuffle className="w-5 h-5 text-purple-400" />,
      description: "Distribute tasks across clusters to ensure uniform resource utilization."
    },
    {
      title: "Queue Management",
      icon: <Database className="w-5 h-5 text-blue-400" />,
      description: "Utilize buffers to absorb temporary traffic spikes without shedding load."
    },
    {
      title: "Scheduling Algorithms",
      icon: <CalendarClock className="w-5 h-5 text-pink-400" />,
      description: "Decide which buffered requests to prioritize (e.g., LIFO, FIFO, or Priority)."
    },
    {
      title: "System Protection",
      icon: <Lock className="w-5 h-5 text-orange-400" />,
      description: "Protect databases and memory from runaway cascades using circuit breakers."
    }
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900 bg-slate-950">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
          Core Educational Objectives
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base">
          This simulator maps practical distributed systems engineering concepts to an interactive model.
          Discover the pillars of resilient server architectures.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {objectives.map((obj, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-all duration-250 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800/60 flex items-center justify-center mb-4">
                {obj.icon}
              </div>
              <h3 className="font-display text-base font-semibold text-slate-200 mb-2">{obj.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{obj.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
