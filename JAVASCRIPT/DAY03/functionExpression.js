// function add(a,b){
//     return a+b;
// }
// console.log(add(34,23));

//? expression
// const result = function(a,b){
//     return a+b;
// }
// console.log(result(34,23));

//? passing the function in the parameters
 
// function newfun(fn){
//     console.log(fn(99,99));
// }
// newfun(result);

//? this is Strict Mode
// "use strict";
// function add(){
//     console.log(this);
// }
// add();

//* USING CALL()

const emp1 = {
    name : "ravi"
};

function greet(city){
    console.log(this.name + " from " + city);
}

greet.call(emp1,"hyderabad")


//* getter setter 
//* GETTER method is defined using the get keyword

// const student = {
//     firstName : "Surya",
//     lastName : "holdy",

//     get fullName(){
//         return this.firstName + " " + this.lastName;
//     }
// }

// console.log(student.fullName);

//* setter keyword 



// const student = {
//     firstName: "",

//* Use the setter to update the firstName property
//     set fullName(value) {
//         this.firstName = value; 
//     }
// };

// student.fullName = "nandeesh";
// console.log(student.firstName); // Logs: "nandeesh"



