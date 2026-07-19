// give the grade according to the number

let mark = prompt("enter the marks");

if (mark >=90 && mark <=100){
mark = "grade A";

}
else if (mark >=80 && mark <=90){
mark = "grade B";
}
else if (mark >=70 && mark <=80){
mark = "grade c";

}
else if (mark >=60 && mark <=70){
mark = "grade d";
}
else if (mark >=50 && mark <=60){
mark = "grade e";
}
else{
    mark = "grade f"
}

console.log(mark)
