import { Request, Response, NextFunction } from 'express';
import { SERVER_CONFIG } from '../config/serverConfig';

export function validateSimulationInput(req: Request, res: Response, next: NextFunction): void {
  const {
    incomingRequests,
    capacity,
    processingDelay,
    maxQueueSize,
    rateLimit,
    queueEnabled
  } = req.body;

  const errors: string[] = [];

  // Helper for checking if value is defined and numeric
  const isNumber = (val: any) => typeof val === 'number' && !isNaN(val);

  // 1. Validate incomingRequests
  if (incomingRequests === undefined || incomingRequests === null) {
    errors.push('incomingRequests is required.');
  } else if (!isNumber(incomingRequests)) {
    errors.push('incomingRequests must be a valid number.');
  } else if (incomingRequests < 0) {
    errors.push('incomingRequests cannot be negative.');
  } else if (incomingRequests > SERVER_CONFIG.LIMITS.MAX_INCOMING_REQUESTS) {
    errors.push(`incomingRequests exceeds the simulation limit of ${SERVER_CONFIG.LIMITS.MAX_INCOMING_REQUESTS}.`);
  }

  // 2. Validate capacity
  if (capacity === undefined || capacity === null) {
    errors.push('capacity is required.');
  } else if (!isNumber(capacity)) {
    errors.push('capacity must be a valid number.');
  } else if (capacity < 0) {
    errors.push('capacity cannot be negative.');
  } else if (capacity > SERVER_CONFIG.LIMITS.MAX_SERVER_CAPACITY) {
    errors.push(`capacity exceeds the simulation limit of ${SERVER_CONFIG.LIMITS.MAX_SERVER_CAPACITY}.`);
  }

  // 3. Validate processingDelay (optional - default is fine)
  if (processingDelay !== undefined && processingDelay !== null) {
    if (!isNumber(processingDelay)) {
      errors.push('processingDelay must be a valid number.');
    } else if (processingDelay < 0) {
      errors.push('processingDelay cannot be negative.');
    } else if (processingDelay > SERVER_CONFIG.LIMITS.MAX_PROCESSING_DELAY) {
      errors.push(`processingDelay exceeds the simulation limit of ${SERVER_CONFIG.LIMITS.MAX_PROCESSING_DELAY} ms.`);
    }
  }

  // 4. Validate maxQueueSize (optional - default is fine)
  if (maxQueueSize !== undefined && maxQueueSize !== null) {
    if (!isNumber(maxQueueSize)) {
      errors.push('maxQueueSize must be a valid number.');
    } else if (maxQueueSize < 0) {
      errors.push('maxQueueSize cannot be negative.');
    } else if (maxQueueSize > SERVER_CONFIG.LIMITS.MAX_QUEUE_SIZE) {
      errors.push(`maxQueueSize exceeds the simulation limit of ${SERVER_CONFIG.LIMITS.MAX_QUEUE_SIZE}.`);
    }
  }

  // 5. Validate rateLimit (optional - default is fine)
  if (rateLimit !== undefined && rateLimit !== null) {
    if (!isNumber(rateLimit)) {
      errors.push('rateLimit must be a valid number.');
    } else if (rateLimit < 0) {
      errors.push('rateLimit cannot be negative.');
    } else if (rateLimit > SERVER_CONFIG.LIMITS.MAX_RATE_LIMIT) {
      errors.push(`rateLimit exceeds the simulation limit of ${SERVER_CONFIG.LIMITS.MAX_RATE_LIMIT}.`);
    }
  }

  // 6. Validate queueEnabled
  if (queueEnabled !== undefined && queueEnabled !== null) {
    if (typeof queueEnabled !== 'boolean') {
      errors.push('queueEnabled must be a boolean value.');
    }
  }

  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
    return;
  }

  next();
}
