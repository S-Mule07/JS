// DOM
// document.getElementById
let c=document.getElementById("h11")
c.style.backgroundColor="purple"
c.style.color="white"
c.style.textAlign="Center"

// document.getElementsByClassName
let a=document.getElementsByClassName("c1")
for(let i=0;i<a.length;i++){
    a[0].style.color="pink"
    a[1].style.backgroundColor="orange"
    a[2].style.fontStyle="italic"
}


// // document.getElementsByTagName
let b=document.getElementsByTagName("span")
for(let j=0;j<b.length;j++)
   b[0].style.color="black"
   b[1].style.color="red" 
   b[2].style.color="black"
   b[3].style.color="pink"

// document.querySelector
let c=document.querySelector("h12")
for(let i=0;i<c.length;i++)
    c[0].style.color="pink"
    c[1].style.backgroundColor="orange"
    c[i].style.fontStyle="italic"


// document.querySelectorAll

