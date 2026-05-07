console.log("hello world");
console.log("Corbin Simplicio");
//alert("hello java script");
alert("hello java script");
//variables
let name = "Corbin";
let age = 34;
console.log(name);
console.log(age);
let name2 = "Simplicio";
let age2 = 9;
console.log(name2);
console.log(age2);
let sum = age + age2;
console.log(sum);
let message = " this is a good sign";
console.log(message);   
//function reuseable block of  code.
//function greet(name){
    //alert("hello students, my name is " + name);
//}
//greet("Corbin");
//greet("Simplicio");
function showCorbin(){
    alert("hello students, my name is " + name);
}
function showSimplicio(){
    alert("hello students, my name is " + name2);
}
function showage(){
    alert("the sum of our ages is " + age);
}
function showname(){
    alert(" Name should be " + name + " " + name2);
}
function showmessage(){
    alert("this is a good sign");
}
function changeText(){
    alert(document.getElementById("mytext").textContent = "hello soon to be javascript masters!");
}