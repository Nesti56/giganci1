"use strict"

const btn = document.getElementById("run-btn");
const container = document.getElementById("game-container");
const scoreDispley = document.getElementById("score");

function moveButton(){
    const maxX = container.clientWidth - btn.offsetWidth;
    const maxY = container.clientHeight - btn.offsetHeight;
    const newX = Math.floor(Math.random()* maxX);
    const newY = Math.floor(Math.random()* maxY);
    btn.style.left = newX + "px";
    btn.style.top = newY + "px";
}

btn.addEventListener("mouseover", moveButton);