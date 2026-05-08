import { AppLayout, Card, DataTable, Input } from "../../../components/ui";
import { monitoringApi } from "../../../lib/api";

/**
 * Notification settings page
 *
 * **Page Description:**
 * Reviews notification targets and provides a simple foundation for future configuration.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Notification target list
 * - Placeholder inputs for future configuration
 */
export default async function NotificationsSettingsPage() {
  const notifications = await monitoringApi.getNotifications();

  return (
    <AppLayout>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card title="Test Configuration">
          <div className="space-y-3">
            <Input placeholder="Notification target" defaultValue="#alerts" />
            <Input placeholder="Notification title" defaultValue="Critical error alert" />
          </div>
        </Card>
        <Card title="Recent Notifications">
          <DataTable
            headers={["Type", "Target", "Title"]}
            rows={notifications.map((notification) => [
              notification.type,
              notification.target,
              notification.title
            ])}
          />
        </Card>
      </div>
    </AppLayout>
  );
}
