import { useState, FormEvent } from 'react';
import { Play, RotateCcw, AlertTriangle, ShieldCheck, Cpu } from 'lucide-react';
import { SimulationInput } from '../types';

interface SimulationControlsProps {
  onRun: (input: SimulationInput) => void;
  isLoading: boolean;
}

export default function SimulationControls({ onRun, isLoading }: SimulationControlsProps) {
  // Input states initialized with defaults
  const [incomingRequests, setIncomingRequests] = useState<number>(150);
  const [capacity, setCapacity] = useState<number>(100);
  const [processingDelay, setProcessingDelay] = useState<number>(120);
  const [maxQueueSize, setMaxQueueSize] = useState<number>(50);
  const [rateLimit, setRateLimit] = useState<number>(200);
  const [queueEnabled, setQueueEnabled] = useState<boolean>(true);

  // Quick preset loader
  const loadPreset = (presetName: string) => {
    switch (presetName) {
      case 'normal':
        setIncomingRequests(60);
        setCapacity(100);
        setProcessingDelay(100);
        setMaxQueueSize(50);
        setRateLimit(200);
        setQueueEnabled(true);
        break;
      case 'buffered_spike':
        setIncomingRequests(140);
        setCapacity(100);
        setProcessingDelay(150);
        setMaxQueueSize(60);
        setRateLimit(250);
        setQueueEnabled(true);
        break;
      case 'severe_overload':
        setIncomingRequests(350);
        setCapacity(100);
        setProcessingDelay(200);
        setMaxQueueSize(40);
        setRateLimit(400);
        setQueueEnabled(true);
        break;
      case 'no_queue_drop':
        setIncomingRequests(150);
        setCapacity(80);
        setProcessingDelay(150);
        setMaxQueueSize(0);
        setRateLimit(300);
        setQueueEnabled(false);
        break;
      case 'strict_rate_limiting':
        setIncomingRequests(220);
        setCapacity(100);
        setProcessingDelay(100);
        setMaxQueueSize(50);
        setRateLimit(80);
        setQueueEnabled(true);
        break;
      case 'zero_capacity':
        setIncomingRequests(100);
        setCapacity(0);
        setProcessingDelay(200);
        setMaxQueueSize(50);
        setRateLimit(200);
        setQueueEnabled(true);
        break;
      default:
        break;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onRun({
      incomingRequests,
      capacity,
      processingDelay,
      maxQueueSize: queueEnabled ? maxQueueSize : 0,
      rateLimit,
      queueEnabled
    });
  };

  const handleReset = () => {
    setIncomingRequests(150);
    setCapacity(100);
    setProcessingDelay(120);
    setMaxQueueSize(50);
    setRateLimit(200);
    setQueueEnabled(true);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-900 rounded-2xl p-6 h-full flex flex-col justify-between">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
            <Cpu className="w-4 h-4 text-teal-400" />
            Simulator Parameters
          </h3>
          
          {/* Quick Preset Buttons */}
          <div className="mb-6">
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">
              Scenarios & Presets
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Healthy Load', val: 'normal' },
                { label: 'Buffered Spike', val: 'buffered_spike' },
                { label: 'Severe Overload', val: 'severe_overload' },
                { label: 'Strict Rate Limit', val: 'strict_rate_limiting' },
                { label: 'Drop (No Queue)', val: 'no_queue_drop' },
                { label: 'Zero Capacity', val: 'zero_capacity' }
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => loadPreset(preset.val)}
                  className="px-2.5 py-1.5 text-[11px] font-medium rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-teal-400 hover:border-teal-400/40 cursor-pointer transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {/* Incoming Requests */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium">Incoming Requests (RPS)</span>
                <span className="text-teal-400 font-bold">{incomingRequests} req/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="5"
                value={incomingRequests}
                onChange={(e) => setIncomingRequests(Number(e.target.value))}
                className="w-full accent-teal-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
              />
            </div>

            {/* Server Capacity */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium">Server Capacity</span>
                <span className="text-teal-400 font-bold">{capacity} req/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="300"
                step="5"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full accent-teal-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
              />
              {capacity === 0 && (
                <div className="mt-1 flex items-center gap-1.5 text-[10px] text-red-400 font-medium">
                  <AlertTriangle className="w-3 h-3 flex-shrink-0" />
                  <span>Zero capacity models complete server failure.</span>
                </div>
              )}
            </div>

            {/* Rate Limit */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium">Rate Limit Ceiling</span>
                <span className="text-teal-400 font-bold">{rateLimit} req/s</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={rateLimit}
                onChange={(e) => setRateLimit(Number(e.target.value))}
                className="w-full accent-teal-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
              />
            </div>

            {/* Processing Delay */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium">Processing Delay</span>
                <span className="text-teal-400 font-bold">{processingDelay} ms</span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={processingDelay}
                onChange={(e) => setProcessingDelay(Number(e.target.value))}
                className="w-full accent-teal-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
              />
            </div>

            {/* Queue Toggle */}
            <div className="pt-2">
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-300 font-medium">Enable Queue System</span>
                  <span className="text-[10px] text-slate-500">Enable in-memory buffers</span>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={queueEnabled}
                    onChange={(e) => setQueueEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-950 border border-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 peer-checked:after:bg-teal-500 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-950/40 peer-checked:border-teal-500/60"></div>
                </div>
              </label>
            </div>

            {/* Queue Size */}
            {queueEnabled && (
              <div className="pt-2">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-300 font-medium">Max Queue size</span>
                  <span className="text-teal-400 font-bold">{maxQueueSize} slots</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="5"
                  value={maxQueueSize}
                  disabled={!queueEnabled}
                  onChange={(e) => setMaxQueueSize(Number(e.target.value))}
                  className="w-full accent-teal-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer disabled:opacity-30"
                />
              </div>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2 pt-4 border-t border-slate-950">
          <button
            id="trigger-simulation-action-btn"
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50 transition-all duration-150"
          >
            {isLoading ? (
              <span className="inline-block animate-spin rounded-full h-3.5 w-3.5 border-2 border-slate-950 border-t-transparent" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            Run Simulation
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors text-xs uppercase tracking-wider cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Defaults
          </button>
        </div>
      </form>
    </div>
  );
}
