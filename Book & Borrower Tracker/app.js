import { book } from "./book.js";
import { student } from "./student.js";

console.log("=== Book & Borrower Tracker ===");
console.log("Book:", book.getBookDetails());
console.log("Student:", student.getStudentDetails());
console.log(book.getBorrowerMessage());
