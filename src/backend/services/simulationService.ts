import { SERVER_CONFIG } from '../config/serverConfig';
import { SimulationInput, SimulationResult, ServerMetrics, LogEntry } from '../models/simulation';
import { logger } from '../utils/logger';

class SimulationService {
  // Current in-memory server state
  private lastMetrics: ServerMetrics = {
    incomingRequests: 0,
    acceptedRequests: 0,
    rejectedRequests: 0,
    queuedRequests: 0,
    queueUsage: 0,
    cpuUtilization: SERVER_CONFIG.BASE_CPU_USAGE,
    memoryUsage: SERVER_CONFIG.BASE_MEM_USAGE,
    serverHealth: 'HEALTHY',
    responseTime: 0
  };

  private lastActiveTimestamp: number = Date.now();

  /**
   * Run the backpressure simulation calculation
   */
  public runSimulation(input: SimulationInput): SimulationResult {
    const {
      incomingRequests,
      capacity,
      processingDelay = SERVER_CONFIG.DEFAULTS.PROCESSING_DELAY,
      maxQueueSize = SERVER_CONFIG.DEFAULTS.MAX_QUEUE_SIZE,
      rateLimit = SERVER_CONFIG.DEFAULTS.RATE_LIMIT,
      queueEnabled = SERVER_CONFIG.DEFAULTS.QUEUE_ENABLED
    } = input;

    this.lastActiveTimestamp = Date.now();

    // 1. Rate Limiting Check
    const rateLimitedRequests = Math.max(0, incomingRequests - rateLimit);
    const trafficAfterRateLimit = incomingRequests - rateLimitedRequests;

    let accepted = 0;
    let queued = 0;
    let rejected = rateLimitedRequests; // rate limited requests are immediately rejected

    if (capacity === 0) {
      // Zero capacity case
      if (queueEnabled) {
        queued = Math.min(trafficAfterRateLimit, maxQueueSize);
        rejected += (trafficAfterRateLimit - queued);
      } else {
        rejected += trafficAfterRateLimit;
      }
    } else {
      // 2. Capacity Check
      accepted = Math.min(trafficAfterRateLimit, capacity);
      const remainingAfterCapacity = trafficAfterRateLimit - accepted;

      // 3. Queue Handling
      if (queueEnabled) {
        queued = Math.min(remainingAfterCapacity, maxQueueSize);
        rejected += (remainingAfterCapacity - queued);
      } else {
        rejected += remainingAfterCapacity;
      }
    }

    // 4. Server Utilization Calculations
    const serverUtilization = capacity > 0 ? (accepted / capacity) * 100 : (incomingRequests > 0 ? 100 : 0);
    const queueUsage = maxQueueSize > 0 ? (queued / maxQueueSize) * 100 : 0;
    const overloaded = incomingRequests > capacity;

    // 5. Total Response Processing Time Simulation
    // Queue buffer adds to the latency (queuing delay)
    // More items in queue means they sit longer before processing
    const queuingDelay = queued > 0 ? (queued * (processingDelay * 0.15)) : 0;
    const processingTime = processingDelay + queuingDelay;

    // 6. Determine Response Status
    let responseStatus = 'OK';
    if (overloaded) {
      if (queued > 0 && rejected > 0) {
        responseStatus = 'OVERLOADED_WITH_BACKPRESSURE'; // Queue full, some dropped
      } else if (queued > 0) {
        responseStatus = 'BUFFERED_BACKPRESSURE'; // Some queued, none dropped yet
      } else {
        responseStatus = 'SERVICE_UNAVAILABLE'; // No queue, dropped directly
      }
    }

    const result: SimulationResult = {
      incomingRequests,
      capacity,
      accepted,
      queued,
      rejected,
      serverUtilization: Math.min(100, Math.round(serverUtilization * 10) / 10),
      queueUsage: Math.min(100, Math.round(queueUsage * 10) / 10),
      overloaded,
      processingTime: Math.round(processingTime),
      responseStatus,
      rateLimitedRequests
    };

    // 7. Calculate and update current server health state in real-time
    this.updateServerState(input, result);

    return result;
  }

  /**
   * Updates global server state metrics based on latest simulation run
   */
  private updateServerState(input: SimulationInput, result: SimulationResult) {
    const { accepted, queued, rejected, capacity, serverUtilization, queueUsage } = result;

    // Simulate CPU and Memory based on load
    let targetCpu = SERVER_CONFIG.BASE_CPU_USAGE;
    if (capacity > 0) {
      targetCpu += (accepted / capacity) * 75; // process capacity uses up to 75% CPU
    } else if (input.incomingRequests > 0) {
      targetCpu += 40; // even on 0 capacity, trying to parse requests burns CPU
    }
    // Rate limit checking burns a tiny bit of CPU per incoming request
    targetCpu += (input.incomingRequests * 0.02);
    targetCpu = Math.min(100, Math.round(targetCpu * 10) / 10);

    let targetMem = SERVER_CONFIG.BASE_MEM_USAGE;
    // Queued items consume memory buffers
    if (input.queueEnabled && input.maxQueueSize > 0) {
      targetMem += (queued / input.maxQueueSize) * 45; // queue consumes up to 45% RAM
    }
    targetMem += (accepted * 0.05); // active connections consume some memory
    targetMem = Math.min(100, Math.round(targetMem * 10) / 10);

    // Determine Health
    let health: 'HEALTHY' | 'WARNING' | 'OVERLOADED' = 'HEALTHY';
    if (targetCpu >= 90 || targetMem >= 90 || result.overloaded) {
      health = 'OVERLOADED';
    } else if (targetCpu >= 70 || targetMem >= 75 || queueUsage > 50) {
      health = 'WARNING';
    }

    this.lastMetrics = {
      incomingRequests: result.incomingRequests,
      acceptedRequests: accepted,
      rejectedRequests: rejected,
      queuedRequests: queued,
      queueUsage: result.queueUsage,
      cpuUtilization: targetCpu,
      memoryUsage: targetMem,
      serverHealth: health,
      responseTime: result.processingTime
    };

    // Create a simulation log entry
    const logEntry: LogEntry = {
      timestamp: new Date().toISOString(),
      id: Math.random().toString(36).substring(2, 11).toUpperCase(),
      input,
      result,
      systemState: {
        cpu: targetCpu,
        memory: targetMem,
        health
      }
    };

    logger.addLog(logEntry);
  }

  /**
   * Fetches latest metrics with time-based decay simulation
   * If the user doesn't call /simulate, the CPU and RAM should slowly drop back to idle state.
   */
  public getMetrics(): ServerMetrics {
    const now = Date.now();
    const elapsedSeconds = (now - this.lastActiveTimestamp) / 1000;

    if (elapsedSeconds > 2) {
      // Decay CPU and memory back toward idle baseline
      const decayFactor = Math.exp(-SERVER_CONFIG.METRICS_DECAY_RATE * elapsedSeconds);
      
      const currentCpu = this.lastMetrics.cpuUtilization;
      const currentMem = this.lastMetrics.memoryUsage;

      const decayedCpu = SERVER_CONFIG.BASE_CPU_USAGE + (currentCpu - SERVER_CONFIG.BASE_CPU_USAGE) * decayFactor;
      const decayedMem = SERVER_CONFIG.BASE_MEM_USAGE + (currentMem - SERVER_CONFIG.BASE_MEM_USAGE) * decayFactor;

      // Decay response time and queue/request numbers
      const decayedResponseTime = this.lastMetrics.responseTime * decayFactor;
      const decayedQueueUsage = this.lastMetrics.queueUsage * decayFactor;

      this.lastMetrics = {
        incomingRequests: Math.round(this.lastMetrics.incomingRequests * decayFactor),
        acceptedRequests: Math.round(this.lastMetrics.acceptedRequests * decayFactor),
        rejectedRequests: Math.round(this.lastMetrics.rejectedRequests * decayFactor),
        queuedRequests: Math.round(this.lastMetrics.queuedRequests * decayFactor),
        queueUsage: Math.round(decayedQueueUsage * 10) / 10,
        cpuUtilization: Math.round(decayedCpu * 10) / 10,
        memoryUsage: Math.round(decayedMem * 10) / 10,
        serverHealth: decayedCpu >= 90 ? 'OVERLOADED' : (decayedCpu >= 70 ? 'WARNING' : 'HEALTHY'),
        responseTime: Math.round(decayedResponseTime)
      };

      this.lastActiveTimestamp = now;
    }

    return this.lastMetrics;
  }

  /**
   * Direct trigger of standard server status
   */
  public getHealthStatus(): { status: string; uptime: number; health: string; timestamp: string } {
    const metrics = this.getMetrics();
    return {
      status: metrics.serverHealth === 'OVERLOADED' ? 'DEGRADED' : 'UP',
      uptime: process.uptime(),
      health: metrics.serverHealth,
      timestamp: new Date().toISOString()
    };
  }
}

export const simulationService = new SimulationService();
