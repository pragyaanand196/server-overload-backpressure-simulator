import { Request, Response, NextFunction } from 'express';
import { simulationService } from '../services/simulationService';
import { logger } from '../utils/logger';
import { SimulationInput } from '../models/simulation';

export class SimulationController {
  /**
   * Run simulation endpoint (POST /api/simulate)
   */
  public runSimulation(req: Request, res: Response, next: NextFunction): void {
    try {
      const {
        incomingRequests,
        capacity,
        processingDelay,
        maxQueueSize,
        rateLimit,
        queueEnabled
      } = req.body;

      const input: SimulationInput = {
        incomingRequests: Number(incomingRequests),
        capacity: Number(capacity),
        processingDelay: processingDelay !== undefined ? Number(processingDelay) : 150,
        maxQueueSize: maxQueueSize !== undefined ? Number(maxQueueSize) : 50,
        rateLimit: rateLimit !== undefined ? Number(rateLimit) : 120,
        queueEnabled: queueEnabled !== undefined ? Boolean(queueEnabled) : true
      };

      const result = simulationService.runSimulation(input);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      logger.error('Error running simulation controller', error);
      next(error);
    }
  }

  /**
   * Get server health endpoint (GET /api/health)
   */
  public getHealth(req: Request, res: Response, next: NextFunction): void {
    try {
      const healthStatus = simulationService.getHealthStatus();
      res.status(200).json({
        success: true,
        data: healthStatus
      });
    } catch (error) {
      logger.error('Error getting server health controller', error);
      next(error);
    }
  }

  /**
   * Get server running metrics endpoint (GET /api/metrics)
   */
  public getMetrics(req: Request, res: Response, next: NextFunction): void {
    try {
      const metrics = simulationService.getMetrics();
      res.status(200).json({
        success: true,
        data: metrics
      });
    } catch (error) {
      logger.error('Error getting metrics controller', error);
      next(error);
    }
  }

  /**
   * Get historical simulation logs (GET /api/logs)
   */
  public getLogs(req: Request, res: Response, next: NextFunction): void {
    try {
      const logs = logger.getLogs();
      res.status(200).json({
        success: true,
        data: logs
      });
    } catch (error) {
      logger.error('Error getting simulation logs controller', error);
      next(error);
    }
  }

  /**
   * Clear historical simulation logs (POST /api/logs/clear)
   */
  public clearLogs(req: Request, res: Response, next: NextFunction): void {
    try {
      logger.clearLogs();
      res.status(200).json({
        success: true,
        message: 'Simulation logs cleared successfully'
      });
    } catch (error) {
      logger.error('Error clearing simulation logs controller', error);
      next(error);
    }
  }
}

export const simulationController = new SimulationController();
