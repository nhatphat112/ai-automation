import { AppLayout, Card } from "../../components/ui";
import { bookApi } from "../../lib/api";

/**
 * Orders page
 *
 * **Page Description:**
 * Lists user orders and high-level status values.
 *
 * **Access Control:** Authenticated users intended. No guard implemented yet.
 *
 * **Features:**
 * - Order history list
 * - Status and payment summary
 */
export default async function OrdersPage() {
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
