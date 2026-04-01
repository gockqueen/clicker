let headerElement = document.querySelector("h1");
let bodyElement = document.querySelector("h2");

let headers = [".", "..", "...",".."];
let colors = ["pink", "white", "blue","teal"];
let index = 0;
let clicker1 = 0;

setInterval(()=>{
    headerElement.textContent = window.innerWidth;
}, 1)
setInterval(()=>{
    headerElement.style.color = colors[index];
}, 500)
setInterval(()=>{
    index=index+clicker1;
    bodyElement.textContent = index;
}, 1000)

function Clicker(){
    bodyElement.textContent = index;
    document.querySelector(".Clicker1").textContent = clicker1;
}

document.getElementById("actionButton").addEventListener("click", ()=> {
    index++;
    Clicker();
})

document.getElementById("buyMore").addEventListener("click", ()=> {
    if(index>=10) {
        index=index-10;
        clicker1++;
        Clicker();
    }
})