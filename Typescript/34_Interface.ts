interface Browser {
    open(): void;
}

class Chrome implements Browser {
    open(): void {
        console.log("Opening Chrome Browser")
    }
}

class Firefox implements Browser {
    open(): void {
        console.log("Opening Firefox Browser")
    }
}

let browser1 = new Chrome();
browser1.open();

let browser2 = new Firefox();
browser2.open();