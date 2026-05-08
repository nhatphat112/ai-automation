import { AppLayout, BookCard, Button, Card } from "../components/ui";
import { mockBooks } from "../lib/mock-data";

/**
 * Book storefront home page
 *
 * **Page Description:**
 * Entry page for browsing featured books and moving into the purchase flow.
 *
 * **Access Control:** Public page
 *
 * **Features:**
 * - Featured titles
 * - Quick navigation into catalog and auth
 */
export default function HomePage() {
  return (
    <AppLayout>
      <Card title="Curated technical reading" description="A lightweight storefront foundation for the Book AI System.">
        <div className="flex flex-wrap gap-3">
          <Button href="/books">Browse books</Button>
          <Button href="/login">Sign in</Button>
        </div>
      </Card>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {mockBooks.map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    </AppLayout>
  );
}
