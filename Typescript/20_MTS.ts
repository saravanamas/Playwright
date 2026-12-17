let employee = {
    name: "Shammi",
    role: "Automation Test Engineer",
    city: "Mumbai"
};

console.log(employee.name); // Shammi
console.log(employee.role); // Automation Test Engineer
console.log(employee.city);; // Mumbai

let { name, city } = employee; // Object Destructuring
console.log(name); // Shammi
name = 'Pummy';
console.log(name); // Pummy
console.log(city);; // Mumbai

// Array Destructuring
let browsers = ["Chrome", "Firefox", "Edge"];
let [browser1, browser2, browser3] = browsers; // Array Destructuring
console.log(browser1); // Chrome
console.log(browser2); // Firefox
console.log(browser3); // Edge

// Note: Object Destructuring normally uses property names but Array Destructuring works by position

console.log("=============================================")

// Spread Operator with array
// 1st way
let browsersB = ["Chrome", "Firefox"];
let allBrowsers = [...browsersB, "Edge", "Safari"]; // ...browsersB used for spread operator concept
console.log(allBrowsers); // [ 'Chrome', 'Firefox', 'Edge', 'Safari' ]

// 2nd Way - combining array in spread operator
let group1 = ["Apple", "Banana"];
let group2 = ["Mango", "Grapes"];
let allFruits = [...group1, ...group2];
console.log(allFruits); // [ 'Apple', 'Banana', 'Mango', 'Grapes' ]

// 3rd Way - Spread with Objects
let user = {
    username : "Admin",
    password: "admin123"
}

let updatedUser = {
    ...user,
    browser: "Chrome"
}
console.log(updatedUser); // { username: 'Admin', password: 'admin123', browser: 'Chrome' }
console.log('=============================================');

// Optional Chaining (?.)
let employee2: {
  name: string;
  address?: {
    city: string; // Note: image has "string" in quotes, which is a string literal type in TS
  };
} = {
  name: "Shammi",
};

console.log(employee2?.address?.city); // undefined - Optional Chaining
console.log("Optional Chaining Completed");
console.log("========================================");

// Nullish Coalescing (??) - 1st way - Value is undefined
let browserName: string | undefined;
console.log(browserName); // undefined
let selectedBrowser = browserName ?? "Chrome"; // Nullish Coalescing
console.log(selectedBrowser); // Chrome
console.log("========================================");

// Nullish Coalescing (??) - 2nd way - Value is available
let browserName2: string | undefined = "Firefox";
let selectedBrowser2 = browserName2 ?? "Chrome"; // Nullish Coalescing
console.log(selectedBrowser2); // Firefox (Note: image comment says // Chrome)
console.log("========================================");

// Nullish Coalescing (??) - 3rd way - Value is null
let browserName3: string | null = null;
let selectedBrowser3 = browserName3 ?? "Chrome"; // Nullish Coalescing
console.log(selectedBrowser3); // Chrome
console.log("========================================");