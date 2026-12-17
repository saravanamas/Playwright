// Enum is used to define a fixed set of named values
//let environment = "QA";
//environment = "QAA";

enum Environment {
    QA = "QA",
    DEV = "DEV",
    PROD = "PROD"
}
let env: Environment = Environment.QA; // This is an enum variable that can hold only the defined values
console.log("Environment: " + env); // Environment: QA
