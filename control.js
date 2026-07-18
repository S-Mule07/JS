//Conditional statement

//If else

//let num=57
let num=56
if(num%2==0){
    console.log("This is even number");
    
}

//else if
//here we can check multiple condition according to multiple block

let age=prompt("Enter your age")

if (age==15){
    console.log("You are eligible for SSC");
}
else if(age==18){
    console.log("You are eligible for HSC");    
}
else if(age==21){
    console.log("You are eligible for Degree");    
}
else if(age==24){
    console.log("You are eligible for Masters");    
}
else{
    console.log("You can join fortune");
    
}

//To check the given number is largest among three numbers


//Switch Case

let time=12

switch (time){
    case 6:
    console.log("Good Morning");
    break;

    case 12:
    console.log("Good Afternoon");
    break;


    case 4:
    console.log("Good Evening");
    break;


    case 10:
    console.log("Good Night");
    break;

    default:
        console.log("Invalid Input");
        
}


