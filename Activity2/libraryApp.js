import { book, formatBookRecord } from "./bookModule.js";

// Dot notation accesses the object's named properties.
console.log("Title:", book.title);
console.log("Author:", book.author);
console.log("Year:", book.year);

// The method uses `this` to read properties from the book object.
console.log("Book label:", book.getBookLabel());

// The helper formats a record with a supplied status.
console.log(formatBookRecord(book, "Available"));
