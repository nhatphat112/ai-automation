import { AppLayout, BookCard, Card } from "../../../components/ui";
import { bookApi } from "../../../lib/api";

/**
 * Admin books page
 *
 * **Page Description:**
 * Reviews the current catalog with a minimal admin-facing layout.
 *
 * **Access Control:** Admin users intended. No guard implemented yet.
 *
 * **Features:**
 * - Catalog review
 * - Foundation for future create and edit actions
 */
export default async function AdminBooksPage() {
  const books = await bookApi.getBooks();

  return (
    <AppLayout>
      <Card title="Book management" description="Current catalog snapshot for admin review.">
        <div className="grid gap-4 md:grid-cols-2">
          {books.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      </Card>
    </AppLayout>
  );
}
