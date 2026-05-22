// let number =34;
// number = "hello"; // works
// number = true;  // works
// console.log(number)

// USING LABELS 
// myBlock: {
//     console.log("this is the start of myblock");
//     if(true){
//         break myBlock;
//         console.log("this is never run");
//     }
// }

// ARRAYS
// let fruits = ["apple","banana","grapes"];
// console.log(fruits)

// let numbers = new Array(1,2,3,4,5);
// console.log(numbers)
// typeof(numbers)

// let emptyArray=[2,3,4];   
// console.log(emptyArray)


// FOR OF LOOP
// const fruitss = ["apple","banana","grpes"]
// for(const fruit of fruitss){
//     console.log(fruit);
// }


// SPREAD OPERATOR (...)
// const fruits1 = ["apple","banana","grpes"];
// // const fruits2 = [..."orange","chikiu"];
// const fruits3 = ["nandeesh","john","robert"];
// const combinedArray = [...fruits1,...fruits3];
// console.log(combinedArray)


// // NEW THING
// const names = [..."nandeesh"];
// console.log(names)

// AADING ELEMENTS TO ARRAY AT THE END AND FISRT
// const numbers101 = [1,2,3,4];
// const newarray=[8,...numbers,99];
// console.log(newarray)




// const animals = ["dog","cat","human"];
// function fun(animals){
//     for(var item of animals){
//         console.log(item);
//     }
// }
// fun(animals);

// FUNCTIONS

// function multiply(a,b){
//     return a*b;
// }
// console.log(multiply(34,23));



// CALLING VS REFERENCINGG FUNTION
// function sayHello(){
//     return "hello world";
// }
// let text = sayHello();
// console.log(text)
// console.log(sayHello)

// function with parameters

// function fullName(first,last){
//     return `${first} ${last}`;
// }
// console.log(fullName("nandeesh","hiremath"))

// default parameters
// function add(x,y=34){
//     console.log(x+y);
// }
// add(34,23);
// add(99);


// function multiply(a,b){
//     let c=a+b;
// }
// let result=multiply(34,99);





// if a function does not return value then return value will be undefined
// function multiply(a,b){
//     let c=a+b;
// }
// let result=multiply(34,99);


// JavaScript functions do not check the number of arguments received.
// function toCelsius(fahrenheit) {
//   return (5/9) * (fahrenheit-32);
// }

// let value = toCelsius("John");
// console.log(value)



// experimenting with Nan and undefined
// function checking(a,b) {
//   return a*b;
// }

// console.log(checking(34));
// console.log(checking("david"));



// REST PARAMETER
// function sum(...args) {
//   let sum=0
//   for(let x of args){
//     sum += x;
//   }
//   console.log(sum);
  
// }
// sum(3,4,5,3,2);
// sum(34,12);




// FUNCTION EXPRESSION

// function newFun(fun) {
//   return fun();
// }

// const sayHello= function(){
//     console.log("say hello")
// };

// newFun(sayHello);
// console.log(typeof(sayHello));
// console.log(newFun)



// ARROW FUNCTIONS
// const product = (a,b) => a*b;
// product(34,23)


// // OBJECTS
// const car = {
//     name:"porsche",
//     model:"ER23",
//     year:"2022"
// }
// console.log(car);
// car.color="red";
// console.log(car);


// /CHECKING THE EXISTANCE OF PROPERTY
// let result="name" in car;
// console.log(result)

// DISPLAYING THE OBJECT
// const person = {
//   name: "John",
//   age: 30,
//   city: "New York"
// };
// console.log(person);
// typeof(person);
// let text = person;
// typeof(text);



// returning object of object

// function newfun(person) {
//     return "this"+ person;
// }
// newfun(person);



// using object.values()
//  const person = {
//   name: "John",
//   age: 30,
//   city: "New York"
// };
// const myarrayy=Object.values(person);
// console.log(myarrayy);
// console.log(typeof(myarrayy));
// let text = myarrayy.toString();
// console.log(text);

// JSON CONVERSION
// const persons = {
//     name:"nandeesh",
//     class:"middle",
//     place:"pune"
// }

// let text=JSON.stringify(persons);
// console.log(text);
// typeof(text);
// let newText=JSON.parse(text);
// console.log(newText);
// typeof(newText);


// OBJECT CONSTRUCTURE FUNCTIONS
// function Person(first,last,age) {
//     this.firstName=first;
//     this.lastName=last;
//     this.age=age;
//     this.country="India";
// }
// const myFather=new Person("john","doe",34);
// const mySelf=new Person("nandeesh","hiremath",34);
// console.log(myFather);

// // Person.weight=34;  // you cannot add directly to Person function


// Person.prototype.weight=22;
// console.log(Person);
// let a = [1, 2];
// let b = a;

// a[0]=99;
// console.log(a);
// console.log(b);




