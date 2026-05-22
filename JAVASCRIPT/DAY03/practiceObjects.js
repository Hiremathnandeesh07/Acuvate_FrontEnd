
// OBJECTS
// const car = {
//     name:"porsche",
//     model:"ER23",
//     year:"2022"
// }
// console.log(car);

// u can add properties after creating objects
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



// factory function -  a normal function that returs objects

// normal object constructor function
// function Person(name,age,place){
//     this.name=name;
//     this.age=age;
//     this.place=place;
//     this.greeting = function() {
//         console.log(`hello ${this.name}`);
//     }
// }
// const person1=new Person("nandeesh",34,"pune");
// const person2=new Person("john",33,"london");

/*  here the both the objects are given the copies of Person
*  so when i get adress of both they are different
*/
// console.log(person1 == person2);



// factory function
// function Animal(name,age){
//     return {
//         name :name,
//         age :age,
//         greet(){
//             console.log(`hello ${this.name}`);
//         }
//     }
// }
// Animal.prototype.newgreetings=function(){
//     console.log(`heelo &{this.name}`)
// }
// const animal1=Animal("nandeesh",34);
// const animal2=Animal("peter",11);




// function Person(first, last, age, eyecolor) {
//   this.firstName = first;
//   this.lastName = last;
//   this.age = age;
//   this.eyeColor = eyecolor;
  
// }
// console.log(Person);

// Person.prototype.nationality = "English";