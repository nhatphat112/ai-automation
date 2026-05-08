import { LOCAL_SERVICE_URLS } from "@book-ai/config";
import { mockBooks, mockCart, mockOrders } from "./mock-data";

const baseUrl =
  process.env.NEXT_PUBLIC_BOOK_API_URL ?? LOCAL_SERVICE_URLS.BOOK_API;

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${baseUrl}${path}`, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const payload = (await response.json()) as { data: T };
    return payload.data;
  } catch {
    return fallback;
  }
}

export const bookApi = {
  getBooks: () => safeFetch("/books", mockBooks),
  getBook: async (id: string) =>
    safeFetch(`/books/${id}`, mockBooks.find((item) => item.id === id) ?? mockBooks[0]),
  getCart: () => safeFetch("/cart", mockCart),
  getOrders: () => safeFetch("/orders", mockOrders)
};
