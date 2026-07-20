// loops is used to run block of code repeatdly.

// for loop - it is used to run block of code repeatedly as the specifeid condition is true. it used when user know number of iteration.

//syntax
/*
for(intialization;condition;inc/dec){
          //code
}
*/ 

//eg print the number

let i = 1;
for(i=1;i<=5;i++){

    console.log(i)

}


//eg sum of the number
let sum = 0;
for(let x=0;x<=5;x++){
sum = sum + x;
}
console.log(sum)


// while loop - it is uued to execute block of code repeatdly as many time as the specified condition is true. it is use when the number of iteration is not fixed.

//syntax

/*
while(condition){
    //code
}
*/

//eg print hello

let j = 1;
while(j<=5){
  console.log("hello")
  j++
}



// do-while loop - it is used to run block of code repeatdly, even if the comdition is not true it will executed at least one time.


//syntax

/*
do{
 //code
}
 while(condition);
*/

//eg
let n = 1;

do {
  console.log(n);
  n++;
} while (n <= 5);



//for of loop - used in string and arrays and give the each latter of the given charactor.

//syntax
/*
for(var of str){
  //code
}
*/

//eg

let str = "naitik";
let size = 0;
for( val of str){
console.log(val);
size++
}


// for in - it is used in the object and gives the keys

//syntax
/*
for(let key in obj){
   //code
}
*/

//eg

let student = {
fav :"cricket",
love : "coding",
doing : "learning",
};

for (let key in student){

  console.log("key",key,"value", student[key]);
}