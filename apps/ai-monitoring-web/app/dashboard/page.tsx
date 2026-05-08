import { AppLayout, Card, SeverityBadge } from "../../components/ui";
import { monitoringDashboard, mockBugTasks, mockErrors } from "../../lib/mock-data";

/**
 * Monitoring dashboard page
 *
 * **Page Description:**
 * Operational overview for current error volume, bug task load, and recent signals.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Error summary cards
 * - Server health snapshot
 * - Recent errors
 * - Recent bug tasks
 */
export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Total Errors">
          <p className="text-3xl font-semibold text-white">{monitoringDashboard.totalErrors}</p>
        </Card>
        <Card title="Critical / High">
          <p className="text-3xl font-semibold text-white">{monitoringDashboard.criticalErrors}</p>
        </Card>
        <Card title="Open Bug Tasks">
          <p className="text-3xl font-semibold text-white">{monitoringDashboard.openBugTasks}</p>
        </Card>
        <Card title="Server Health">
          <p className="text-3xl font-semibold capitalize text-white">{monitoringDashboard.serverHealth}</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Recent Errors">
          <div className="space-y-3">
            {mockErrors.map((error) => (
              <div key={error.id} className="rounded-2xl border border-slate-800 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{error.errorName}</p>
                  <SeverityBadge severity={error.severity} />
                </div>
                <p className="mt-2 text-sm text-slate-400">{error.errorMessage}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Recent Bug Tasks">
          <div className="space-y-3">
            {mockBugTasks.map((task) => (
              <div key={task.id} className="rounded-2xl border border-slate-800 p-4">
                <p className="font-medium text-white">{task.title}</p>
                <p className="mt-2 text-sm text-slate-400">{task.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
