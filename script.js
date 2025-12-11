let startBtn = document.querySelector("#startBtn");
let modal = document.querySelector(".modal");
let is_modalOpened = 0;
let main = document.querySelector("main");
const menu = document.getElementById("contextMenu");

window.addEventListener('click', () => {
    if(is_modalOpened){
        modal.classList.remove('open');
        is_modalOpened = 0;
    }
});


startBtn.addEventListener("click",(e)=>{
    e.stopPropagation(); 
    if(is_modalOpened){
        modal.classList.remove('open');
        is_modalOpened = 0;

    }else{
        modal.classList.add('open');
        is_modalOpened = 1;
    }
})
modal.addEventListener("click", (e) => {
    e.stopPropagation();
});

window.addEventListener("contextmenu", (e) => {
    e.preventDefault();

    menu.style.display = "block";
    menu.style.left = e.clientX + "px";
    menu.style.top = e.clientY + "px";
    modal.classList.remove('open');
        is_modalOpened = 0;
});

// Normal click par menu hide ho jaaye
window.addEventListener("click", () => {
    menu.style.display = "none";
    
});
