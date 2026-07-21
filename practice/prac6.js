// avg marks of students

let marks = [50,60,70,80,90];
let sum = 0;

 for (let i of marks){
   sum=sum+i;
 }
 console.log("avg marks is equal to:",sum / marks.length)



// final price after 10% off

let arr = [250,750,500,400,455];
for(let i =0;i<arr.length;i++){
let offer= arr[i]/10;
arr[i]-=offer;
}
console.log(arr)

//array method using in example

let hero = ["akshay","salman","rahul","amir"];
hero.shift() 
hero.splice(1,1,"hrithik")
hero.push("naitik")
console.log(hero)

