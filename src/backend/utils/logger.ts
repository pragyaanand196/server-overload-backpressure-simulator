import { LogEntry } from '../models/simulation';

class SimulationLogger {
  private logs: LogEntry[] = [];
  private maxLogs = 100;

  info(message: string, meta?: any) {
    const timestamp = new Date().toISOString();
    console.log(`[INFO] [${timestamp}] ${message}`, meta ? JSON.stringify(meta) : '');
  }

  error(message: string, error?: any) {
    const timestamp = new Date().toISOString();
    console.error(`[ERROR] [${timestamp}] ${message}`, error ? error : '');
  }

  warn(message: string, meta?: any) {
    const timestamp = new Date().toISOString();
    console.warn(`[WARN] [${timestamp}] ${message}`, meta ? JSON.stringify(meta) : '');
  }

  addLog(entry: LogEntry) {
    this.logs.unshift(entry); // Newest first
    if (this.logs.length > this.maxLogs) {
      this.logs.pop();
    }
    this.info(`Simulation processed: ID=${entry.id}, Status=${entry.result.responseStatus}, Overloaded=${entry.result.overloaded}`);
  }

  getLogs(): LogEntry[] {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }
}

export const logger = new SimulationLogger();
