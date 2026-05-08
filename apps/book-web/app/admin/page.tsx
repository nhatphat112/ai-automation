import { AppLayout, Button, Card } from "../../components/ui";

/**
 * Admin overview page
 *
 * **Page Description:**
 * Landing page for basic bookstore administration.
 *
 * **Access Control:** Admin users intended. No guard implemented yet.
 *
 * **Features:**
 * - Navigation to books and orders admin areas
 */
export default function AdminPage() {
  return (
    <AppLayout>
      <Card title="Admin workspace" description="Manage core bookstore data during the MVP phase.">
        <div className="flex flex-wrap gap-3">
          <Button href="/admin/books">Manage books</Button>
          <Button href="/admin/orders">Manage orders</Button>
        </div>
      </Card>
    </AppLayout>
  );
}
