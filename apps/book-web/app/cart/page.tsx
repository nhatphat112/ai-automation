import { AppLayout, Button, Card, CartItem } from "../../components/ui";
import { bookApi } from "../../lib/api";

/**
 * Cart page
 *
 * **Page Description:**
 * Reviews the current cart and links to checkout.
 *
 * **Access Control:** Authenticated users intended. No guard implemented yet.
 *
 * **Features:**
 * - Cart item list
 * - Checkout entry point
 */
export default async function CartPage() {
  const cart = await bookApi.getCart();

  return (
    <AppLayout>
      <Card title="Your cart" description="Current line items for the checkout flow.">
        <div className="space-y-3">
          {cart.items.map((item) => (
            <CartItem key={item.id} {...item} />
          ))}
        </div>
        <div className="mt-6">
          <Button href="/checkout">Proceed to checkout</Button>
        </div>
      </Card>
    </AppLayout>
  );
}
