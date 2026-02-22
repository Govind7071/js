let obj = 
{
    name:"Govind",
    sec : "CSE 18",
    sub : "xyz"

};

for (let key in obj){
    console.log(key)
};
console.log("the values are :")
for (let key in obj){
    console.log(obj[key])
};

for (let key in obj){
    console.log(key,obj[key])
};