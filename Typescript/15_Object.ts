let a:{empname:string,age:number} = {empname:"John",age:30};
console.log(a.empname);
console.log(a.age);

a.empname= "Doe";
console.log(a.empname);
a.age= 35;
console.log(a.age);

let b:{empname:string,age?:number} = {empname:"Jane",age:50};
console.log(b.empname);
console.log(b.age);