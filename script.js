const divideNumbers = (num1, num2) => {

    return new Promise((resolve, reject) => {

        if (num2 === 0) {
            reject("Error: Division by zero is not allowed.");
        } else {
            resolve(num1 / num2);
        }

    });

};

// Test Case 1
divideNumbers(10, 2)
    .then(result => console.log("10 / 2 =", result))
    .catch(error => console.log(error));

// Test Case 2
divideNumbers(10, 0)
    .then(result => console.log("10 / 0 =", result))
    .catch(error => console.log(error));

// Test Case 3
divideNumbers(50, 5)
    .then(result => console.log("50 / 5 =", result))
    .catch(error => console.log(error));

// Test Case 4
divideNumbers(81, 9)
    .then(result => console.log("81 / 9 =", result))
    .catch(error => console.log(error));

// Test Case 5
divideNumbers(100, 4)
    .then(result => console.log("100 / 4 =", result))
    .catch(error => console.log(error));