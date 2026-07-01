import { Router } from 'express';
import { simulationController } from '../controllers/simulationController';
import { validateSimulationInput } from '../middleware/validationMiddleware';

const router = Router();

// Run simulation
router.post('/simulate', validateSimulationInput, (req, res, next) => {
  simulationController.runSimulation(req, res, next);
});

// Get metrics
router.get('/metrics', (req, res, next) => {
  simulationController.getMetrics(req, res, next);
});

// Get health
router.get('/health', (req, res, next) => {
  simulationController.getHealth(req, res, next);
});

// Get logs history
router.get('/logs', (req, res, next) => {
  simulationController.getLogs(req, res, next);
});

// Clear logs history
router.post('/logs/clear', (req, res, next) => {
  simulationController.clearLogs(req, res, next);
});

export default router;
