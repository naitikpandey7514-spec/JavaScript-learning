// conditional statement -Conditional statements are used to make decisions in a program. They execute different blocks of code based on whether a condition is True or False.


// if statement - if statement is a block of code that need to be executed only if the specified condition evaluated to true.
//syntax

/*
if (condition){
    #code
}*/


//eg

let age = 25;
if(age > 18){

    console.log("you can vote")
}


// if-else - it is used to for decision making statement . if the first condition is true if block exceuted 

//syntax
/*
if(contion){
    //code
}
else;
   //code
*/
   //eg

   let marks = 75;
   if(marks >= 70){
    console.log("grade A");
   }
   else {
    console.log("increase your marks");
   }


   //else if - used to check multiple condition.
   // syntax

   /*  
   if(cond){
   //code
   }
   else if(cond){
   //code
   }
   else{
    //code
    }
   */


    //eg

    let score = 200;

    if(score > 200){
     console.log("you win")
    }
    else if(score === 200){
        console.log("match drawn")
    }
    else{
        console.log("you lose")
    }
   