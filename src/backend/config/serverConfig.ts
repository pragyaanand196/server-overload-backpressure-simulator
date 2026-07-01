export const SERVER_CONFIG = {
  PORT: 3000,
  HOST: '0.0.0.0',
  ENV: process.env.NODE_ENV || 'development',
  
  // Simulation Defaults
  DEFAULTS: {
    INCOMING_REQUESTS: 100,
    SERVER_CAPACITY: 80,
    PROCESSING_DELAY: 150, // milliseconds
    MAX_QUEUE_SIZE: 50,
    RATE_LIMIT: 120,
    QUEUE_ENABLED: true,
  },
  
  // Hard limits for validation
  LIMITS: {
    MAX_INCOMING_REQUESTS: 10000,
    MAX_SERVER_CAPACITY: 5000,
    MAX_PROCESSING_DELAY: 5000, // max 5 seconds
    MAX_QUEUE_SIZE: 2000,
    MAX_RATE_LIMIT: 5000,
  },
  
  // Real world simulation settings
  METRICS_DECAY_RATE: 0.15, // decay metrics back towards idle state
  BASE_CPU_USAGE: 5.5, // % idle CPU
  BASE_MEM_USAGE: 42.1 // % idle Memory
};
