let firstName: string = 'Saravana';
let city: string = 'Chennai';
console.log(firstName);
console.log(city);

console.log(firstName[0]);

console.log(firstName.length);

let message: string ="Hi Type";
console.log(message.toUpperCase());
console.log(message.substring(0, 4));
console.log(message.indexOf('Type'));
console.log(message.charAt(1));

let userName: string = "  Saravana Kumar  ";
console.log(userName.trim());
console.log(userName.trimStart());
console.log(userName.trimEnd());

let tech: string = "TypeScript, JavaScript, NodeJS";
let result = tech.split(",");   
console.log(result);
console.log(result[2]);

let fullName = firstName + " " + city;
console.log(fullName);

let a:string = "Hello";
let b:number = 10;
console.log(`My name is ${a} and my age is ${b}`); // backticks= below button
