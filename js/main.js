//  arrow function

// let myFunction = (a, b) =>a * b;
// let result = myFunction(4, 5);
// let result1 = myFunction(10, 5);
// console.log(result);
// console.log(result1);


// let simple = () =>"Hello world";
// console.log(simple());

// let simple = () =>{
//     console.log("hello world");
    
// }

// simple();


// object

// let person = {
//     firstName: "Rabeya",
//     lastName : "Mim",
//     age: 23,
//     bloodGroup: "O+",
//     student: "Northern",
//     dist: "Khulna",
//     nationlity: "Bangladeshi",
//     religion: "Islam",
//     maritalStatus: "Unmarried",
//     income: 2000,
//     company: "BCTI",
// }
// convert normal object to json object

// let jsonObject= JSON.stringify(person);

// console.log(jsonObject);

// convert json object to normal javascript object
// let normalObject= JSON.parse(jsonObject)
// console.log(normalObject);



// person.language= "Bengali";
// delete person.age;

// for (let x in person)
   
// console.log(x);
    
// console.log(person[x]);




// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   id: 5566,
// //   fullName: function() {
// //     return this.firstName + " " + this.lastName + " " + this.specialIdentity
// //   },
//   income: 20000,
//   specialIdentity:"blue eye🧿",
// };

// let result = person.firstName + " " +person.lastName
// console.log(result);


// array
// var personName = ["mary", "mim", "dola", "aishi","sabira", "elias","jony", "jahangir", "nafiz"];

// for show value

// for(let y of personName){
//     console.log(y);
// }
 // for show indexing
// for (let z in personName){
//     console.log(z);
    
// }






// personName.push("Dada")
// personName.pop()
// personName.shift()
// personName.unshift("Musa")

// let length = personName.length;
// personName[2]="Kaberi"
// console.log(personName );

const time = new Date();
const time1 = time.toLocaleString()
console.log(time1);
