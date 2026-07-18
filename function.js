//Function types
//Named function
function add(a,b){
    console.log(a+b);
}
add(5,7)

//Ananomous function
function(a,b){
    console.log(a+b);
}
(5,7)

//IIf
(function(a,b){
    console.log(a-b);    
}
(5,7))

//Function with Expression
let mul=function(p,q){
    console.log(p*q);    
}
mul(10,2)
//Arrow function ()=>
    let square=((r,s)=>{
        console.log(r*s);
        
    })
//Nested function

function grandparent(){
    console.log("I am GP");

    function parent(){
        console.log("I am parent");

    function child(){
        console.log("I am child");
        
    }
       return child 
    }
    
}