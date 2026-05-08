import Link from "next/link";
import { AppLayout, BookCard } from "../../components/ui";
import { bookApi } from "../../lib/api";

/**
 * Books listing page
 *
 * **Page Description:**
 * Catalog page for browsing available books.
 *
 * **Access Control:** Public page
 *
 * **Features:**
 * - Book grid
 * - Detail page links
 */
export default async function BooksPage() {
  const books = await bookApi.getBooks();

  return (
    <AppLayout>
      <div className="grid gap-4 md:grid-cols-2">
        {books.map((book) => (
          <Link key={book.id} href={`/books/${book.id}`}>
            <BookCard {...book} />
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
