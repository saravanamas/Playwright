class MethodOverload1 {
    a(): void; // a method declaration with no parameter
    a(testData: number): void; // a method declaration with number parameter

    // Defination of a method
    a(testData?: number) {
        console.log("a method");
        console.log("==================================================");
        console.log(testData); //Add console.log(testData); inside the method implementation to print 500.

    }
}

let obj = new MethodOverload1();
obj.a(); // a method
obj.a(500); // a method

console.log("==================================================");

class MethodOverride1 {
    open() {
        console.log("Opening Browser");
    }
}

class Chrome extends MethodOverride1 {
    open() {
        console.log("Opening Chrome");
    }
}

let abc = new Chrome();
abc.open();