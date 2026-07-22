
// square of the number
let cal = [1,2,3,4,5,6];
cal.forEach(function get_value(val){
    console.log(val*val);
});

// print the largest number using the reduce method.

let num = [1,7,8,4,6];
let largestnum = num.reduce((pre,curr)=>{
 return pre>curr? pre:curr;
});
console.log("largest num:",largestnum);