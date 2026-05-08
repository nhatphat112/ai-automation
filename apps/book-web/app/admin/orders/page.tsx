import { AppLayout, Card } from "../../../components/ui";
import { bookApi } from "../../../lib/api";

/**
 * Admin orders page
 *
 * **Page Description:**
 * Reviews orders that may need manual status updates during MVP operations.
 *
 * **Access Control:** Admin users intended. No guard implemented yet.
 *
 * **Features:**
 * - Order summary cards
 * - Foundation for future status update actions
 */
export default async function AdminOrdersPage() {
  const orders = await bookApi.getOrders();

  return (
    <AppLayout>
      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id} title={order.id} description={`Status: ${order.status}`}>
            <p className="text-sm text-oak/60">Payment: {order.paymentStatus}</p>
            <p className="mt-2 font-semibold">${order.totalAmount}</p>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}
