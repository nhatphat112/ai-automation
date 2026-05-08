import { AppLayout, Card, DataTable } from "../../components/ui";
import { monitoringApi } from "../../lib/api";

/**
 * Server metrics page
 *
 * **Page Description:**
 * Displays current and historical system health measurements.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Current metric card
 * - Historical metric table
 */
export default async function ServerMetricsPage() {
  const currentMetric = await monitoringApi.getCurrentMetric();
  const history = await monitoringApi.getMetricHistory();

  return (
    <AppLayout>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card title="Current Metric">
          <div className="space-y-2 text-sm text-slate-300">
            <p>CPU Usage: {currentMetric?.cpuUsage ?? 0}%</p>
            <p>Memory Usage: {currentMetric?.memoryUsage ?? 0}%</p>
            <p>Disk Usage: {currentMetric?.diskUsage ?? 0}%</p>
          </div>
        </Card>
        <Card title="Metric History">
          <DataTable
            headers={["App", "CPU", "Memory", "Uptime"]}
            rows={history.map((metric) => [
              metric.appName,
              `${metric.cpuUsage}%`,
              `${metric.memoryUsage}%`,
              `${metric.uptime}s`
            ])}
          />
        </Card>
      </div>
    </AppLayout>
  );
}
