export const book = {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    year: "1954-1955",
    getBookDetails() {
        return `${this.title} by ${this.author} (${this.year})`;
    }
};
