class EmployeeClass {
    name = "Shammi"; // public access modifiers
    public role = "Automation Tester"; // public access modifier
    private city = "Pune"; // private access modifier
    protected company = "Google"; // protected access modifier

    aMethod() {
        console.log(this.name); // Shammi
        console.log(this.role); // Automation Tester
        console.log(this.city); // Pune
        console.log(this.company); // Google
        console.log("-------------------"); // Shammi
        this.bMethod(); //Since bMethod() is declared as private, you can call it only from within the same class using this.bMethod().
    }

    private bMethod() {
        console.log(this.name); // Shammi
        console.log(this.role); // Automation Tester
        console.log(this.city); // Pune
    }
}

let emp1 = new EmployeeClass(); // Craeting Object
emp1.aMethod();
console.log("-------------------"); // Shammi

//emp1.bMethod(); // Error - Property 'bMethod' is private and only accessible within class 'EmployeeClass'
