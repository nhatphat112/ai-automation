import Link from "next/link";
import { AppLayout, Card, DataTable, SeverityBadge, StatusBadge } from "../../components/ui";
import { monitoringApi } from "../../lib/api";

/**
 * Bug task listing page
 *
 * **Page Description:**
 * Tracks repair work created from monitored errors.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Bug task table
 * - Severity and workflow status
 * - Detail page navigation
 */
export default async function BugTasksPage() {
  const bugTasks = await monitoringApi.getBugTasks();

  return (
    <AppLayout>
      <Card title="Bug Tasks" description="Operational repair tasks created from error triage.">
        <DataTable
          headers={["Task", "Severity", "Status", "Assigned", "Detail"]}
          rows={bugTasks.map((task) => [
            task.title,
            <SeverityBadge key={`${task.id}-severity`} severity={task.severity} />,
            <StatusBadge key={`${task.id}-status`} status={task.status} />,
            task.assignedAgent ?? "Unassigned",
            <Link key={`${task.id}-detail`} href={`/bug-tasks/${task.id}`} className="text-signal">
              Open
            </Link>
          ])}
        />
      </Card>
    </AppLayout>
  );
}
