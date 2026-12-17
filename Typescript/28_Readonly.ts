class Readonly {
    empName = "Shammi";
    readonly company = "xyz company"
}

let r1 = new Readonly();
console.log(r1.empName); // Shammi
r1.empName = "Peter";
console.log(r1.empName); // Peter
console.log(r1.company); // xyz company
//r1.company = "ABC Company"; // Error: Cannot assign to 'company' because it is a read-only property.