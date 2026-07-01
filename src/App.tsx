import { useState, useRef } from 'react';
import Hero from './components/Hero';
import Overview from './components/Overview';
import LearningObjectives from './components/LearningObjectives';
import SimulationControls from './components/SimulationControls';
import SimulationVisualizer from './components/SimulationVisualizer';
import ResultsDashboard from './components/ResultsDashboard';
import BackpressureFlowchart from './components/BackpressureFlowchart';
import RealWorldApplications from './components/RealWorldApplications';
import PerformanceMetrics from './components/PerformanceMetrics';
import KeyConcepts from './components/KeyConcepts';
import SimulationLogs from './components/SimulationLogs';
import Footer from './components/Footer';

import { runSimulation } from './services/api';
import { SimulationInput, SimulationResult } from './types';
import { PlayCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function App() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [triggerUpdate, setTriggerUpdate] = useState<number>(0);

  const simulatorRef = useRef<HTMLDivElement>(null);

  const handleScrollToSimulator = () => {
    if (simulatorRef.current) {
      simulatorRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRunSimulation = async (input: SimulationInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await runSimulation(input);
      setResult(data);
      // Increment state count to force-refresh historical logs and running dials
      setTriggerUpdate((p) => p + 1);
    } catch (err: any) {
      setError(err.message || 'An error occurred during simulation processing.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* 1. Header Hero section */}
      <Hero onScrollToSimulator={handleScrollToSimulator} />

      {/* 2. Educational overview */}
      <Overview />

      {/* 3. Learning cards */}
      <LearningObjectives />

      {/* 4. Core Simulation Engine stage */}
      <div 
        ref={simulatorRef} 
        className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900 scroll-mt-6 w-full"
      >
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 mb-4">
            Interactive Backpressure Engine
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base">
            Adjust client ingestion rates, queues, and server capacities. Watch decisions propagate, buffers saturate, and fail-safes activate.
          </p>
        </div>

        {/* Global Error Alert Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-900/60 text-red-300 text-xs flex items-center gap-2 max-w-4xl mx-auto animate-pulse">
            <AlertCircle className="w-4.5 h-4.5 text-red-400 flex-shrink-0" />
            <div>
              <strong className="font-bold">Simulation Failure:</strong> {error}
            </div>
          </div>
        )}

        {/* Grid Sandbox Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: parameters inputs */}
          <div className="lg:col-span-4 h-full">
            <SimulationControls onRun={handleRunSimulation} isLoading={isLoading} />
          </div>

          {/* Right panel: Visualization & Telemetry Dashboard */}
          <div className="lg:col-span-8 space-y-8">
            <SimulationVisualizer currentResult={result} />
            <ResultsDashboard result={result} />
          </div>
        </div>
      </div>

      {/* 5. Metrics Section with Polling decay dials */}
      <PerformanceMetrics triggerUpdate={triggerUpdate} />

      {/* 6. Dynamic CSS-animated Flowchart */}
      <BackpressureFlowchart />

      {/* 7. Real-world applications references */}
      <RealWorldApplications />

      {/* 8. Recent simulator logs */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-b border-slate-900">
        <div className="grid grid-cols-1 gap-6">
          <SimulationLogs triggerUpdate={triggerUpdate} />
        </div>
      </section>

      {/* 9. Glossary Term cards */}
      <KeyConcepts />

      {/* 10. Page Footer */}
      <Footer />
    </div>
  );
}
