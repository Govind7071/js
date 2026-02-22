user1 = 
{
    name:"mohan",
    age:20,
    dob:"10-10-2020",
    course:'Btech',
}


for (let key of Object.keys(user1)){
    console.log(key);
};

for (let value of Object.values(user1)){
    console.log(value);
};

for (let [key,values] of Object.entries(user1)){
    console.log(key,":",values);
};

user2 = {
    name:"akash",
    greet : function(){
    console.log(`hii ${this.name}`);     //this  ushi block me refer kre ga jisne usko call kiya
    }
}
user2.greet();


user3 ={
    name:'rakesh',
    address:{
        state:"up",city:"varanasi",pin:233227    //nesting of object
    }
}
console.log(user3);
console.log(user3.address);
console.log(user3.address.city);


//swallow copy
const user4 = {...user3};   //use to make independent copy of object(but handle only only level not of nested)
user4.name = "suraj";
console.log(user4); 


//making deep copy that handles all kind of nesting
const user5 = structuredClone(user3);
user5.address.city="Mathura";
console.log(user5);
console.log(user3);