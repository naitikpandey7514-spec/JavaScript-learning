// function - function is a block of code that is used to perform spefic task. it can call whenever needed.


//syntax

/*
// function definition
function funName(parameter){

//code

}
function(argument);   // function call
*/


//eg sum of the two number

function sum(a,b){

    console.log(a + b);
}
sum(5,7);

// note 

// function parameter- local variable of the function and exist on the block scope only.



//arrow function -  compact way  to write function.

//multiplication of the two number using arrow function.

const arrowmulti = (a,b) =>{
    console.log(a * b);
};
arrowmulti(3,4);


//forEach loop in array - it is used when user need to call each element of the array.(val,index,array)
//eg

let cal = [1,2,3,4,5,6];
cal.forEach(function get_value(val){
    console.log(val);
});
// arrow function
let call = [1,2,3,4,5,6]; 
call.forEach((val) => {
    console.log(val);
});


// map-The map() method creates a new array by applying a function to every element of an existing array.

//syntax

/*
array.map(function(currentValue, index, array) {
    return newValue;
});
*/


let set = [5,6,8,9];
let p = set.map((vall) =>{
return vall;
}
);
console.log(p);


// filter - it return new array when the condition/filter is true.

let number = [2,5,8,11,55,77,22];
let even = number.filter((val) =>{
 return val %2 ===0;
});
console.log(even);


// reduce -performs some operations & reduce the array to single value. it return the single value.

let total = [1,4,5,7];
let num1 = total.reduce((pre , curr)=>{

    return pre + curr;
});

console.log(num1);

