let browsers=new Map<any, any>();
browsers.set("browser1", "chrome");
browsers.set("browser2", "safari");
console.log(browsers);

console.log(browsers.size);

browsers.set("browser1", "safari");
console.log(browsers);

browsers.delete("browser2");
console.log(browsers);

let food=new Map<any, any>([
    ["food1", "pizza"], 
    ["food2", "burger"], 
    ["food3", "pasta"]]);
console.log(food);

for(let [key, value] of food){
    console.log("Using key and value: " + key, value);
}

for(let [key, value] of food){
    console.log("Using key 1st way: " + key)
    }

for(let key of food.keys()){
    console.log("Using key 2nd way: " + key)
    }

for(let [key, value] of food){
    console.log("Using value 1st way: " + value)
    }

for(let value of food.values()){
    console.log("Using value 2nd way: " + value)
    }

browsers.forEach((value, key) => {
    console.log("key: " + key)
    console.log("value: " + value)
});

browsers.clear();
console.log(browsers.size);
console.log(browsers);

