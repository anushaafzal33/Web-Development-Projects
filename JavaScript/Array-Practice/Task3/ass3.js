// ASSIGNMENT # 01         "Reassigning var"
var a = 5;
a = 10;
console.log(a);
//Output: 10
//Explanation: var allows reassignment, so "a" is updated to 10.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 02        "Reassigning let"
let b = 15;
b = 25 ;
console.log(b);
//Output: 25
//Explanation: let allows reassignment just like var, but it is block-scoped.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 03       "Reassigning const"

// const c = 35;
// c = 45;
// console.log(c);
// Output: Error
//Explanation: const does not allow reassignment.It causes an error.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 04       "Block Scope with var"
if (true) {

  var d = 50;
}
console.log(d);
// Output: 50
// Explanation: var is not block-scoped. Even if it is declared inside the if block, it is accessible outside also.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 05          "Block Scope with let"

if (true) {
  
  let e = 60; 
} 
//console.log(e); 
// Output:  Error
//Explanation: let is block-scoped, meaning "e" only exists inside the {} block. Accessing it outside causes an error.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 06          "Block Scope with const"

if (true) { 
const f = 70;
}
// console.log(f); 
// Output:  Error
//Explanation: const is also block-scoped like let. It cannot be accessed outside the block where it is declared.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 07           "Mutability with const"

const g = { name: "Alice", age: 25 }; 

g.age = 30;
console.log(g);
//Output: { name: "Alice", age: 30 }
//Explanation: const prevents reassignment of the entire object, but its properties can still be modified.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 08               "Combining var, let, and const"

var num1 = 10;
let num2 = 20;
const num3 = 30;

num1 = 40; // Allowed (var can be reassigned)
num2 = 50; // Allowed (let can be reassigned)
// num3 = 60; // Error (can't reassign a const)

if (true) {
    var num1 = 100; // Accessible outside the block
    let num2 = 200; // Block-scoped
    const num3 = 300; // Block-scoped
    console.log(num1 , num2 , num3);   // Output: 100, 200, 300
}

console.log(num1);  // Output: 100 (var is not block-scoped)
// console.log(num2); // Error: var2 is not defined outside the block
// console.log(num3); // Error: var3 is not defined outside the block


"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 09           "Using const with Arrays"

const h = [1, 2, 3];
h.push(4);
console.log(h); 
// We add 4 to the array using .push(), and it works fine because const arrays cannot be reassigned but can be modified.

"-------------------------------------------------------------------------------------------------------"

//ASSIGNMENT # 10         "Using let and const in Nested Scopes"

let i = 100;
if (true) { 
  const i = 200;
  console.log(i);  // Output: 200
}
console.log(i);  // 100
//The global "i = 100" stays unchanged.
//Inside the block, "const i = 200" is separate and only exists there. So, inside it prints 200, outside it prints 100.

"-------------------------------------------------------------------------------------------------------"