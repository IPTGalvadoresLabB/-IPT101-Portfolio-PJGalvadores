// A borrower record with a method that formats the student's details.
export const student = {
  name: "Alex Santos",
  studentId: "2026-001",
  course: "BS Information Technology",

  getStudentDetails() {
    return `${this.name} (ID: ${this.studentId}) - ${this.course}`;
  },
};
