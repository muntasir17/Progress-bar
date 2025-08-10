let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
let idx = 0;
let btns = document.querySelectorAll(".btn");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");
let bar = document.querySelector(".progressbar");
function progress(){
btns.forEach((key,index)=>{
if(index <= idx){
  key.classList.add("bg-green-600");
}else{
    key.classList.remove("bg-green-600");
}
let progressBar = (idx / (btns.length - 1) * 100);
bar.style.width = `${progressBar}%`;
prev.disabled = idx === 0;
next.disabled = idx === btns.length - 1;
});
}
next.addEventListener("click",()=>{
idx++;
progress();
});
prev.addEventListener("click",()=>{
idx--;
progress();
});













progress()