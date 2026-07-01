import { motion } from 'motion/react';
import { Network, HelpCircle, Activity, ShieldCheck } from 'lucide-react';

export default function Overview() {
  const points = [
    {
      icon: <HelpCircle className="w-5 h-5 text-teal-400" />,
      title: "What is Server Overload?",
      description: "When the rate of incoming client requests surpasses a system's capacity to process them (bounded by CPU, memory, thread pools, or database connections), requests start to accumulate. Unchecked, this triggers memory exhaustion, response timeout cascades, and eventual server crash."
    },
    {
      icon: <Network className="w-5 h-5 text-indigo-400" />,
      title: "What is Backpressure?",
      description: "Backpressure is a feedback mechanism where a downstream system under heavy load signals upstream services to slow down or halt data transmission. In HTTP server contexts, this translates to utilizing buffer queues or rejecting excess incoming traffic to protect core compute."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: "Why Throttling is Crucial",
      description: "Throttling acts as an active shield. By enforcing strict limits on request rates, it guarantees that resources are fairly allocated, malicious or runaway clients (DDoS, bad scripts) are contained, and the server retains an active processing ceiling for legitimate requests."
    },
    {
      icon: <Activity className="w-5 h-5 text-amber-400" />,
      title: "Distributed Applications",
      description: "These patterns are universally applied across cloud infrastructure, API gateways (Kong, AWS API Gateway), message queues (Kafka, RabbitMQ), microservice orchestration, event-driven pipelines, streaming architectures, and low-latency financial clearing systems."
    }
  ];

  return (
    <section id="project-overview-section" className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900 scroll-mt-10">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
          Architectural Overview
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base">
          Distributed systems depend on feedback loops and resource protections to guarantee continuous operation. 
          Explore why servers crash under excessive load and how backpressure provides resilient fail-safes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {points.map((point, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex gap-4 p-6 rounded-2xl bg-slate-900/40 border border-slate-900/60 hover:border-slate-800/80 transition-all duration-300"
          >
            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-slate-950/80 border border-slate-800/40">
              {point.icon}
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-200 mb-2">{point.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{point.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
