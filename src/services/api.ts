import { SimulationInput, SimulationResult, ServerMetrics, LogEntry } from '../types';

const API_BASE = '/api';

export async function runSimulation(input: SimulationInput): Promise<SimulationResult> {
  const response = await fetch(`${API_BASE}/simulate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const message = errData.errors ? errData.errors.join(', ') : errData.message || 'Failed to execute simulation';
    throw new Error(message);
  }

  const result = await response.json();
  return result.data;
}

export async function fetchServerMetrics(): Promise<ServerMetrics> {
  const response = await fetch(`${API_BASE}/metrics`);
  if (!response.ok) {
    throw new Error('Failed to fetch server metrics');
  }
  const result = await response.json();
  return result.data;
}

export async function fetchServerHealth(): Promise<{ status: string; uptime: number; health: string; timestamp: string }> {
  const response = await fetch(`${API_BASE}/health`);
  if (!response.ok) {
    throw new Error('Failed to fetch server health');
  }
  const result = await response.json();
  return result.data;
}

export async function fetchSimulationLogs(): Promise<LogEntry[]> {
  const response = await fetch(`${API_BASE}/logs`);
  if (!response.ok) {
    throw new Error('Failed to fetch simulation logs');
  }
  const result = await response.json();
  return result.data;
}

export async function clearSimulationLogs(): Promise<void> {
  const response = await fetch(`${API_BASE}/logs/clear`, {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error('Failed to clear simulation logs');
  }
}
