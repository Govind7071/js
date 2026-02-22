let obj =  {
    name:"Govind",age : 20, course :"B.Tech",address:"varanasi"

};    // create operation

//Read operation
console.log(obj);

//Update operation
obj.course = "M.Tech"; 
console.log(obj);




 //Delete operation
delete obj.age;
console.log(obj);

console.log(Object.keys(obj));     // returns key in form of array
console.log(Object.values(obj));   // returns value in form of array
console.log(Object.entries(obj));  // returns key,value in form of array

for (let keys in obj){    //looping to get keys
    console.log(keys);
};

for (let keys in obj){   //looping to get values
    console.log(obj[keys]);
}
for (let keys in obj){      //loopig to get keys,value
    console.log(keys,":",obj[keys]);
};

const {name,course}=obj;   //destructuring of objects
console.log(name,course);

