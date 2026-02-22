let arr = [10,20,30,40,50,60,70,80,90];
for (let num of arr){
    console.log(num);
}
console.log(arr.slice(2,5));
console.log(arr.slice(0,-1));

console.log(arr.splice(2,5));
console.log(arr);
let new_arr = arr.splice(1,3,'mohit','hii',50,80);
console.log(new_arr);
console.log(arr);

