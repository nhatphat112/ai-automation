import Link from "next/link";
import { AppLayout, Card, DataTable, SeverityBadge, StatusBadge } from "../../components/ui";
import { monitoringApi } from "../../lib/api";

/**
 * Error events listing page
 *
 * **Page Description:**
 * Shows collected application errors with severity and triage status for operational review.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Error list
 * - Severity display
 * - Status display
 * - Detail page links
 */
export default async function ErrorsPage() {
  const errors = await monitoringApi.getErrors();

  return (
    <AppLayout>
      <Card title="Error Events" description="Structured runtime failures from the monitored apps.">
        <DataTable
          headers={["Error", "Flow", "Severity", "Status", "Detail"]}
          rows={errors.map((error) => [
            error.errorName,
            error.businessFlow,
            <SeverityBadge key={`${error.id}-severity`} severity={error.severity} />,
            <StatusBadge key={`${error.id}-status`} status={error.status} />,
            <Link key={`${error.id}-detail`} href={`/errors/${error.id}`} className="text-signal">
              Open
            </Link>
          ])}
        />
      </Card>
    </AppLayout>
  );
}
