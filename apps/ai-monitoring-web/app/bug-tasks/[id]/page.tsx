import { AppLayout, Badge, Card, SeverityBadge, StatusBadge } from "../../../components/ui";
import { monitoringApi } from "../../../lib/api";

/**
 * Bug task detail page
 *
 * **Page Description:**
 * Shows one bug task with its severity, status, and assigned repair ownership.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Task summary
 * - Severity and status
 * - Error linkage
 * - Ownership overview
 */
export default async function BugTaskDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bugTask = await monitoringApi.getBugTask(id);

  return (
    <AppLayout>
      <Card title={bugTask.title} description={bugTask.description}>
        <div className="flex flex-wrap gap-3">
          <SeverityBadge severity={bugTask.severity} />
          <StatusBadge status={bugTask.status} />
          <Badge>{bugTask.assignedAgent ?? "Unassigned"}</Badge>
          <Badge>{bugTask.errorEventId}</Badge>
        </div>
      </Card>
    </AppLayout>
  );
}
