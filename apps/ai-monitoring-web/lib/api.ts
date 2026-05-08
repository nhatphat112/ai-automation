import { LOCAL_SERVICE_URLS } from "@book-ai/config";
import {
  mockAgentRuns,
  mockBugTasks,
  mockErrors,
  mockMetrics,
  mockNotifications
} from "./mock-data";

const baseUrl =
  process.env.NEXT_PUBLIC_AI_MONITORING_API_URL ?? LOCAL_SERVICE_URLS.AI_MONITORING_API;

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${baseUrl}${path}`, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const payload = (await response.json()) as { data: T };
    return payload.data;
  } catch {
    return fallback;
  }
}

export const monitoringApi = {
  getErrors: () => safeFetch("/error-events", mockErrors),
  getError: async (id: string) =>
    safeFetch(`/error-events/${id}`, mockErrors.find((item) => item.id === id) ?? mockErrors[0]),
  getBugTasks: () => safeFetch("/bug-tasks", mockBugTasks),
  getBugTask: async (id: string) =>
    safeFetch(`/bug-tasks/${id}`, mockBugTasks.find((item) => item.id === id) ?? mockBugTasks[0]),
  getAgentRuns: () => safeFetch("/agent-runs", mockAgentRuns),
  getNotifications: () => safeFetch("/notifications", mockNotifications),
  getCurrentMetric: () => safeFetch("/server-metrics/current", mockMetrics[0]),
  getMetricHistory: () => safeFetch("/server-metrics/history", mockMetrics)
};
