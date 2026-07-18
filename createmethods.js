let body=document.body
let div=document.createElement("div")

div.style.background="linear-gradient(red,black)"
div.style.height="90vh"
div.style.width="100%"

div.innerHTML +=`<h1>Welcome to js</h1>
<button onclick="myclick()">click</button>`
body.appendChild(div)