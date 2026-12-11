const express = require('express');
const mmongoose = require('mongoose');
const app = express();
// read html from data
app.use(express.urlencoded({extended:true}));
//connect to mongdb
mongoose.connect("mongodb://localhost:27017/StudentData")
    .then(() => console,log("MongoDB connected"))
    .catch(err => console.log(err));
//create student schema
const studentSchema=new mongoose.Schema({
    name:String,
    email:String,
    rollno:Number,
    branch:String
});
//create student model
const student=mongoose.model("Student", studentSchema);
//display html form
const path=require('path');
app.get('/',(res)=>{
    res.sendFile(path.join(_dirname, 'index.html'));
});
//store student data in mongodb
app.post('/addstudent',async(req,res)=>{
    const student =new Student({
        name:req.body.name,
        email:req.body.email,
        rollno:req.body.rollno,
        branch:req.body.branch
    });await student()
})