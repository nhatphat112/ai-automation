import { AppLayout, Button, Card, Input } from "../../components/ui";

/**
 * Checkout page
 *
 * **Page Description:**
 * Collects the minimal mock information needed to test the order flow foundation.
 *
 * **Access Control:** Authenticated users intended. No guard implemented yet.
 *
 * **Features:**
 * - Basic checkout form
 * - Place order action placeholder
 */
export default function CheckoutPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl">
        <Card title="Checkout" description="Simplified checkout foundation for order creation testing.">
          <div className="space-y-3">
            <Input placeholder="Shipping name" />
            <Input placeholder="Shipping address" />
            <Input placeholder="Payment method label" />
            <Button>Place order</Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
