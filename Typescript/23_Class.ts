class EmployeeClass {
    name = "Shammi"; // It is class properties
    role = "Test lead"; // Class Properties

    aMethod() {
        console.log(this.name) // this keyword is used to refer to the current object's property
        console.log(this.role) // this keyword is used to refer to the current object's property
        let city = "Bangalore"; // Local Variable
        console.log(city); // Bangalore
    }
}
let emp1 = new EmployeeClass(); // Object creation syntax for EmployeeClass
emp1.name = "Pummy"; // Changing the value of class property
emp1.aMethod();
console.log("========================================");


