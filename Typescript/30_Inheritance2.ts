import { Super1 } from "./29_Inheritance1.ts";

class Super2 extends Super1 {
    b() {
        console.log("Hello b method");
    }
}

let s2 = new Super2();
s2.a(); // inherited from Super1
s2.b(); // belongs to Super2
