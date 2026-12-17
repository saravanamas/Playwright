class Super1 {
    constructor() {
        console.log("Super1 Constructor")
    }
}

class Super2 extends Super1 {
    constructor() {
        super();
        console.log("Super2 Constructor")
        //super();

    }
}

let s2 = new Super2();
console.log("========================================");
let s1 = new Super1();

