// Promise example
let promise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Data Received")
    }, 2000);
});
console.log(promise)

// async
async function getData() {
    return "Data Received"
}

console.log(getData());

// await
function getData2(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data Received")
        }, 2000);
    })
}

async function test() {
    console.log("Start");
    let result = await getData2();
    console.log("End");
}
test();



