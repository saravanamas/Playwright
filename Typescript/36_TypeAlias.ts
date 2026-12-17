type userName = string; // string is existing TypeScript type, type keyword used to create the alias
let user: userName = "Shammi"; // using the alias type - userName is custom type name
console.log("User Name: " + user); // Shammi

type Employee = {
    name: string;
    role: string;
}

let emp: Employee = {
    name: "Shammi",
    role: "Software Engineer"
};
console.log("Employee Name: " + emp.name); // Shammi
console.log("Employee Role: " + emp.role); // Software Engineer