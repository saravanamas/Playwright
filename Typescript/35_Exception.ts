// Exception Handling in TypeScript - try, catch, finally, throw

// 1st way to handle exceptions is using try-catch block
try {
    throw new Error("This is an error");
} catch (error) {
    console.log("Exception Handled - 1st way");
    console.log(error);
}

// 2nd Way - Handling Arithmetic Exception
function divide(a: number, b: number) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}
try {
    let result = divide(10, 0);
    console.log("Result: " + result);
} catch (error) {
    console.error("Exception Handled - 2nd way");
}

// 3rd Way - Handling Exception using try-catch-finally block
try {
    throw new Error("Something went wrong - try-catch-finally");
} catch (error) {
    console.error("Exception Handled - 3rd way");
} finally {
    console.log("Finally will execute always - Exception Handled");
    console.log("-------------------------------");
}

// 4th Way - try-finally block
try {
    throw new Error("Something went wrong - try-finally");
} finally {
    console.log("Finally will execute always - Exception not Handled");
    console.log("-------------------------------");
}


