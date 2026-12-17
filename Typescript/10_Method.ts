let company ='abc';
console.log("outside");


function employee(){
console.log("inside");
let user = 'xyz'; 
console.log(user);
console.log(company);

}

employee();
