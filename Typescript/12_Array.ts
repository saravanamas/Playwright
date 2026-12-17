let x:number[]=[1, 2, 3, 4, 5];
console.log("length of array is: "+x.length);
console.log(x[0]);

let data:any[]=[6, "hello", true, 3.14, 'g'];
console.log(data[0]);
data[0] = "world";
console.log(data[0]);

data.push(100);
console.log(data[5]);

data.pop();
console.log(data[5]);

data.unshift("Raj");
console.log(data);

data.shift();
console.log(data);

let fruits:string[]=["apple", "banana", "mango", "grapes"];
console.log(fruits.includes("banana"));
console.log(fruits.includes("pineapple"));
console.log(fruits.indexOf("mango"));