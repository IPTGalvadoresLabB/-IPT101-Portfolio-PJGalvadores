// A standalone book record with named properties (object creation).
export const book = {
  title: "The Little Prince",
  author: "Antoine de Saint-Exupéry",
  year: 1943,

  // `this` refers to this book object when the method is called as book.getBookLabel().
  getBookLabel() {
    return `${this.title} by ${this.author} (${this.year})`;
  },
};

// A reusable helper that accepts a book and its library status.
export function formatBookRecord(bookRecord, status) {
  return `${bookRecord.title} by ${bookRecord.author} (${bookRecord.year}) — Status: ${status}`;
}
