//array- an array is a special object used to store multiple values in a single variable. Each value in an array is called an element, and each element has an index starting from 0.

//let fruits = ["Apple", "Banana", "Mango"];

//eg

let marks = [78,77,66,77]; // array
 marks [2] = 70          // can change the value
console.log(marks)
console.log(marks.length) //length 
console.log(marks[1])      // indices


// looping over an array- we can print all the element

//eg
// for loop
let arr = ["Virat","rohit","dravid","sunil"];
for(let i = 0;i<arr.length;i++){
    console.log(arr[i]);
}
//for of
for(let ar of arr){
    console.log(ar);
}
// for in

for(let ar in arr){
    console.log(arr);
}



// methods of array


let name = ["Virat","rohit","dravid","sunil"];
//push
let p = name.push("kishan","gill")   //push - to push the element at the end of array.
console.log(p)
//pop
name.pop()                   // remove and return the string.
let del = name.pop()
console.log(del)
//toString
console.log(name.toString()) // convert the array to string.
//unshift
name.unshift("naitik");    // add the element at the starting of array.
console.log(name)
//shift
name.shift()              // remove the element from the starting of array
console.log(name)

//slice
let n1=["naitik","pandey","hello","broo"]; // cut the arrays in small parts
console.log(n1.slice(1,3))

//splice(start,delete,add)
let sp = [1,2,3,4,5,6];

sp.splice(2,0,7,8)      // change the origional array(add,remove,replace)
console.log(sp)





