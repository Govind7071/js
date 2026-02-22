const arr = [10,20,30];
const arr2 = [60,70,true,'akash'];

const arr3 = arr.concat(arr2);
console.log(arr3);


const arr4 = [2,4,5,true,"govind"];
const arr5  = [10,20,30,false];
const arr6 = [100,200,300,500];

const arr_final = [...arr4,...arr5,...arr6];   //spread operator used to concatinate arrays
console.log(arr_final);


const names = ['apple','mango','orange','grapes','mango'];

console.log(names.toString());
console.log(names.join( ' '));     //we can give how to join them
console.log(names.join('-')); 
console.log(names.indexOf('mango'));   //returns the index of that element
console.log(names.lastIndexOf('mango'));  //returns the last index if element repeats
console.log(names.includes('grapes'));   //returns true or false as the element exist or not
names.sort();   //sort the elements of array
console.log(names);
names.reverse();    //reverse the array

console.log(names);

num = [20,15,40,30,25,9,10]
num.sort((a,b)=>a-b);    //sort the numeric array
console.log(num); 