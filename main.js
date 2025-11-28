 let x=document.getElementById("hire-me")
x.addEventListener("click",()=>{
   alert(" Feel free to reach out for collaborations, projects, or just a friendly chat about web development. I'm always open to new opportunities and connections!(contact me: +234 8126031220)")
})
let btn=document.getElementById("burg")
let y=document.querySelector(".block")
btn.addEventListener("click",()=>{
   y.classList.toggle("none")
   if(y.classList.contains("none")){
    btn.src="chevron-down.svg"
   }else{
      btn.src="list (2).svg"
   }
})