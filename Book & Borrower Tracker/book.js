// A book record with a method that uses this and a template literal.
export const book = {
  title: "The Little Prince",
  author: "Antoine de Saint-Exupéry",
  year: 1943,
  borrower: "Alex Santos",

  getBookDetails() {
    return `${this.title} by ${this.author} (${this.year})`;
  },

  getBorrowerMessage() {
    return `${this.borrower} borrowed "${this.title}".`;
  },
};
