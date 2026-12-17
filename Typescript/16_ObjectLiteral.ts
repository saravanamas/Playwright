const person:{name:string, age:number;isStudent:boolean} = {name: "John Doe", age: 25, isStudent: true};
console.log(person.name); // Output: John Doe
console.log(person["age"]); // Output: 25

person.age = 26; // Updating the age property
console.log(person.age); // Output: 26

const name="Rahul";
const age=26;
const user={name,age}; // Shorthand property names
console.log(user); // Output: { name: "Rahul", age: 26 }

const key = "email";
const employee = {name: "Alice", [key]: "abc@gmail.com"}; // Computed property names
console.log(employee); // Output: { name: "Alice", email: "

const company:{name: string,address:{street:string,city: string,zipcode:string}
employee_id:number} = {name: "TechCorp", address: {street: "123 Main St", city: "Metropolis", zipcode: "12345"}, employee_id: 101};

console.log(company.name); // Output: TechCorp
console.log(company.address.city); // Output: Metropolis
console.log(company["address"]["zipcode"]); // Output: 12345
console.log(company.employee_id); // Output: 101
