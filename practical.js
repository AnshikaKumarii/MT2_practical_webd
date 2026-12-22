const express=require(express);
const app=express();
app.use(express.json());
let students=[
    {id:1,name:"anshika",branch:"AIML",semester:3},
    {id:2,name:"rahul",bransh:"AIML",semester:3},
];
//get
app.get('/students',(req,res)=>{
    res.send(students);
});
//post
app.post('/students',(req,res)=>{
    students.push(req.body);
    res.send("students added");;
});
//put
app.put('/students/:id',(req,res)=>{
 let id=parseint(req.params.id);
 let students=students.find(s=>s.id===id);
 if(student){
    student.name=req.body.name;
    student.branch=req.body.branch;
    student.semester=req.body.semester;
    res.send("student added");
 }else{
    res.send("student not found");
 }
});
//delete
app.delete('/students/:id',(req,res)=>{
 let id=parseint(req.params.id);
 let students=students.filter(s=>s.id===id);
 res.send("student deleted");
});
app.listen(3000,()=>{
console.log("server running");
});
