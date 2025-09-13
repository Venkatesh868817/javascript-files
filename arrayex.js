//array exercise
let arr=[85,97,44,37,76,60];

let sum =0;
for(let num in arr){
   sum +=arr[num];
}
let avg=sum/arr.length;
console.log("avg of class=",avg);