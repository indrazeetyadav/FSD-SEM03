// //create one promise that will display user name and password
// //using resolve and if data will be rejected its display error
// new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let err = false;
//         if(!err){
//             resolve("user: cse21,password: 1234")
//         }else{
//             reject("ERROR...:data fail");
//         }
//     },2000)
// }).then((result)=>{
//     console.log(result);
// }).catch((error)=>{
//     console.log(error);
// })

//async / await
console.log("tis is async /await")
async function test(){
    console.log("1")
    await console.log("2")
    console.log("3")
    console.log("4")
}
test();