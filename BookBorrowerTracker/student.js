export const student = {
    name: "Prince Joseph I. Galvadores",
    id: "2026-6710",
    program: "BS Information Technology",
    yearLevel: "2nd Year",

    getStudentDetails() {
        return `Name: ${this.name}\nID: ${this.id}\nProgram: ${this.program}\nYear Level: ${this.yearLevel}`;
    }
};
