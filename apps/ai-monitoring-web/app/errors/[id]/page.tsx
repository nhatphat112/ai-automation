import { AppLayout, Badge, Card, SeverityBadge, StatusBadge } from "../../../components/ui";
import { monitoringApi } from "../../../lib/api";

/**
 * Error event detail page
 *
 * **Page Description:**
 * Displays one structured error event and its triage context.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Error metadata
 * - Severity and status
 * - Request context
 * - Business flow details
 */
export default async function ErrorDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const error = await monitoringApi.getError(id);

  return (
    <AppLayout>
      <Card title={error.errorName} description={error.errorMessage}>
        <div className="flex flex-wrap gap-3">
          <SeverityBadge severity={error.severity} />
          <StatusBadge status={error.status} />
          <Badge>{error.appName}</Badge>
          <Badge>{error.businessFlow}</Badge>
          <Badge>{error.requestId}</Badge>
        </div>
      </Card>
    </AppLayout>
  );
}
