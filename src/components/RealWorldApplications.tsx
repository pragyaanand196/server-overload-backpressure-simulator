import { motion } from 'motion/react';
import { Cloud, Radio, Landmark, ShoppingBag, Users, BrainCircuit, Globe } from 'lucide-react';

export default function RealWorldApplications() {
  const applications = [
    {
      icon: <Globe className="w-5 h-5 text-indigo-400" />,
      title: "API Gateways & Reverse Proxies",
      system: "Kong, Nginx, AWS API Gateway",
      description: "Applies rate limiting and load-shedding to protect downstream microservices from runaway API queries or DDoS bursts."
    },
    {
      icon: <Radio className="w-5 h-5 text-teal-400" />,
      title: "Event Streaming Platforms",
      system: "Apache Kafka, RabbitMQ, Akka",
      description: "Controls consumer pull-rates. When consumers lag, Kafka stalls partition reads, creating upstream flow control backpressure."
    },
    {
      icon: <BrainCircuit className="w-5 h-5 text-purple-400" />,
      title: "AI Inference Clusters",
      system: "vLLM, Triton Inference Server",
      description: "Incoming prompt requests undergo dynamic batching. Backpressure delays requests in queues to match GPU memory limitations."
    },
    {
      icon: <Landmark className="w-5 h-5 text-emerald-400" />,
      title: "Financial & Banking Transaction Systems",
      system: "Ledger Services, Clearing Pipelines",
      description: "Guarantees strict processing guarantees. Rather than dropping, transactions are buffered in ultra-durable queue pools to ensure 0% data loss."
    },
    {
      icon: <ShoppingBag className="w-5 h-5 text-amber-400" />,
      title: "High-Volume E-Commerce Sales",
      system: "Shopify Checkout, Ticketmaster queue",
      description: "Regulates heavy checkout spikes (e.g., ticket drops) by putting users into virtual queues to prevent DB connections collapse."
    },
    {
      icon: <Cloud className="w-5 h-5 text-sky-400" />,
      title: "Serverless & Cloud Compute",
      system: "AWS Lambda, Google Cloud Run",
      description: "Autoscaling requires spin-up latency. Concurrency throttle limits queue or drop requests until cold-starts resolve."
    }
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
          Real-World Applications
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base">
          How modern technical organizations prevent server failures under massive, global-scale traffic workloads.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -3 }}
            className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900/60 hover:border-slate-800 transition-all duration-350 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-center">
                  {app.icon}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-200">{app.title}</h3>
                  <span className="text-[10px] text-slate-500 font-mono">{app.system}</span>
                </div>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{app.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
