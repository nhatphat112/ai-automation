import { AppLayout, Button, Card } from "../../../components/ui";
import { bookApi } from "../../../lib/api";

/**
 * Book detail page
 *
 * **Page Description:**
 * Shows one book and a simple call to action for cart flow testing.
 *
 * **Access Control:** Public page
 *
 * **Features:**
 * - Book detail summary
 * - Add to cart call to action
 */
export default async function BookDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await bookApi.getBook(id);

  return (
    <AppLayout>
      <Card title={book.title} description={book.description}>
        <p className="text-sm text-oak/60">By {book.author}</p>
        <p className="mt-4 text-2xl font-semibold">${book.price}</p>
        <div className="mt-6">
          <Button href="/cart">Add to cart</Button>
        </div>
      </Card>
    </AppLayout>
  );
}
