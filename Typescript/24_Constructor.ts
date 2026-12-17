class EmployeeConstructor {
    name: string;
    role: string;
    age: number;

    constructor(a: string, b: string, c: number) {
        this.name = a;
        this.role = b;
        this.age = c;
       console.log("Parameterized constructor is called");
 
    }
}

let emp1 = new EmployeeConstructor("Shammi", "Lead", 25); //Object creation syntax for the class
let emp2 = new EmployeeConstructor("Alex", "Engineer", 35); //Object creation syntax for the class

console.log(emp1); // EmployeeConstructor { name: 'Shammi', role: 'Lead', age: 25 }
console.log(emp2); // EmployeeConstructor { name: 'Alex', role: 'Engineer', age: 25 } (note: actual output age is 35)
console.log(emp1.name); // Shammi
console.log(emp2.age); // 35
