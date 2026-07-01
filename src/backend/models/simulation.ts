export interface SimulationInput {
  incomingRequests: number;
  capacity: number;
  processingDelay: number;
  maxQueueSize: number;
  rateLimit: number;
  queueEnabled: boolean;
}

export interface SimulationResult {
  incomingRequests: number;
  capacity: number;
  accepted: number;
  queued: number;
  rejected: number;
  serverUtilization: number;
  queueUsage: number;
  overloaded: boolean;
  processingTime: number; // calculated total simulation processing time
  responseStatus: string;
  rateLimitedRequests: number;
}

export interface ServerMetrics {
  incomingRequests: number;
  acceptedRequests: number;
  rejectedRequests: number;
  queuedRequests: number;
  queueUsage: number;
  cpuUtilization: number;
  memoryUsage: number;
  serverHealth: 'HEALTHY' | 'WARNING' | 'OVERLOADED';
  responseTime: number;
}

export interface LogEntry {
  timestamp: string;
  id: string;
  input: SimulationInput;
  result: SimulationResult;
  systemState: {
    cpu: number;
    memory: number;
    health: string;
  };
}
