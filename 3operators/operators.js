// operators - operator is a symbol used to perform an operation.

//1. Arithmetic operation - used to perform mathematical operation.

let a = 5;
let b = 2;

console.log("a + b =",a + b)     //add
console.log("a - b =",a - b)     //subtract
console.log("a * b =",a * b)     //multiplication
console.log("a / b =",a / b)     //division
console.log("a % b =",a % b)     //modulas is gives reminder
console.log("a ** b =",a ** b)   // square

// unary operator
// increment - post (a++) and pre (++a) 
// decrement - post(a--) and pre (--a)
a++ 
console.log("a=",a) //increment 
b--
console.log("b=",b) //decrement



//2. assignment operator - used to assign value to the variable generally from right tp left.

let x = 10;
let y = 5;

console.log(x += 2)
console.log(x -= 2)
console.log(x *= 2)
console.log(x /= 2)
console.log(x **= 2)


//3. comparition operator- used to campare two value and gives boolean output.


let n1 = 6;
let n2 = 12;

console.log(n1 == n2) // equal too
console.log(n1 === n2) // equal too & type
console.log(n1 != n2)  // not equal too
console.log(n1 !== n2) // not equal too & type
console.log(n1 <= n2) // greater then equal to
console.log(n1 >= n2) // less then equal to



//4. logical operator - used to check the expression and give the logical output like true or false.



let cond1 = 6 == 3;
let cond2 = 5 < 5;
console.log(cond1 && cond2)
console.log(cond1 || cond2)
console.log(!(cond1))


// turnary operator

//eg

let age = 50;

let result = age > 18? "you can vote":"can not vote"




