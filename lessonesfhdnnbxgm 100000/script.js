"use strict";

let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let description = document.getElementById("description");
let toggleBtn = document.getElementById("toggle-btn");


toggleBtn.addEventListener("click", function(){

    let isHero = document.body.classList.contains("hero");

    if(isHero){
        document.body.classList.replace("hero", "villain");
        name.textContent = "Bedoes";
        description.textContent = "Zły Bedoes 😈🕷️🎃⚰️💀 (🧡'^'🖤)";
        avatar.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=Gigant"
        avatar.style.borderColor = "#da0808"
        toggleBtn.textContent = "Wróć na Hero"
        
    }else{
       document.body.classList.replace("villain", "hero");
       name.textContent = "Świeży i Hi Hania";
       description.textContent = "૮₍ ˶ᵔ ᵕ ᵔ˶ ₎ა ♡Kawaii!! 🎀🌸✨(｡•̀ᴗ-)✧ 💗";
       avatar.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=Rud";
       avatar.style.borderColor = "#08c1da"
       
       toggleBtn.textContent = "Zmień na Villan"


    }

});



