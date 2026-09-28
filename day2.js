//synchronous and asynchronous programming
// console.log("javascript");
// function hello(){
//     console.log("hello, world");
// }
// hello();
// console.log("this is synchronous programming");

//async programming is executed line by line
// const hello = () => {
//     setTimeout(() => {
//         console.log("hello world");
//     },2000);
// }
// hello();
// console.log("this is async programming");
// //callback, promises, async/await

// function add(n1,n2,callback){
//     console.log(n1 + n2);
//     callback();
// }
// let a=2;
// let b=3;
// add(a,b,sayHi);
// add(a,b,hello);
// add(hello,sayHi);
// function sayHi(){
//     console.log("this is callback function");
// }
// function hello(){
//     console.log("hello world");
// }

function well(callback){
    console.log("welcome to abes");
    callback();
}
well(hello);
function hello(){
    console.log("hi");
}

