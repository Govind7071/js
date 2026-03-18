const str1 = "hiii";
const str2 = 'hiii';

const age = 20;

const str3 = `my age is ${age}`;


console.log(str3);


const str4 = `hii EVERYone EVE EVE`;
console.log(str4.toUpperCase());    //change to upper case

console.log(str4.length);

console.log(str4.toLowerCase());  //change to lower case
console.log(str4.indexOf("EVE"));  //returns the first index of that 
console.log(str4.lastIndexOf("EVE"));   //returns first index of last present if element is repeated

console.log(str4.slice(4,8));    //slice the given string

console.log(str4.slice(4));  
console.log(str4.slice(-7));  
console.log(str4.slice(-7,-2));  

console.log(str4.substring(7,11));   //negative index is not allowed  

for (let i of str1){
    console.log(i);
}
