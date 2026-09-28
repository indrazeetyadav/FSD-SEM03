const fs = require("fs");
fs.writeFileSync("student.txt", "Name: Rahul\nRoll No: 101",(res)=>{
    if(res){
        console.log(res)
    }
});
console.log("file created successfully");