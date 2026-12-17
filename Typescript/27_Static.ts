class Static1 {
    company = "xyz company"; // class properties
    static empName = "Shammi"; // static class properties

    // static method
    static add() {
        let a = 5;
        let b = 6;
        let c = a + b;
        console.log(c);
    }
}

let s1 = new Static1();
console.log(s1.company); // xyz company
console.log(Static1.empName); // Shammi - Static variable can be called direct using class name
Static1.add(); // 11 - Static method calling