let input=new Set<any>();   
input.add(1);   
input.add("hello");
input.add(1);
console.log(input);

let browser=new Set<any>(["chrome", "firefox", "safari", "safari"]);    
console.log(browser);

console.log(browser.has("chrome"));
browser.delete("safari");   
console.log(browser);

console.log(browser.size);

let browsers2=new Set<any>(["chrome", "firefox", "safari"]);
for(let b of browsers2){
    console.log(b);
}

browsers2.clear();
console.log(browsers2.size);
console.log(browsers2);

