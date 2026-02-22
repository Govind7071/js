let student = 
[
    {name:"x",cgpa:4.6,city:"Delhi"},
    {name:"Y",cgpa:4,city:"ghaziabad"},
    {name:"A",cgpa:8.6,city:"Mumbai"},
    {name:"B",cgpa:8.1,city:"Mumbai"},
    {name:"C",cgpa:8.9,city:"Mumbai"},
    {name:"D",cgpa:9.8,city:"Mumbai"},
    {name:"E",cgpa:8.1,city:"Mumbai"},
    {name:"F",cgpa:9.2,city:"Mumbai"},
    {name:"G",cgpa:9.2,city:"Mumbai"},
    {name:"H",cgpa:9.4,city:"Mumbai"},
    {name:"I",cgpa:9.5,city:"Mumbai"}
    
];


console.table(student);


for (let i in student)
{
    if (student[i].name=="Y" ||student[i].cgpa==9.4){
        console.log(student[i], "is at " ,i, "index");
    }

}

arr = [10,20,30,40];
for (let i in arr)
{
    console.log(arr[i]*.9);
}