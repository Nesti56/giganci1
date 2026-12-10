"use strict";

let stickers = [
    "Kukiriniarz", "Sigma", "Patryk Kapustycka", "Płakał", "Lider", "Kaucja", "67", "Nesti", "XD", "Spływaj", "I do pieca", "nie pojem"
]

function drawSticker(){
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];
}

function drawRank(){
    let roll = Math.random()
    if (roll < 0.05) return "Legendarna";
    if (roll < 0.2) return "Epicka";
    if (roll < 0.4) return "Rzadka";
    return "Zwykła";
}


let counter = 0;
let table = document.getElementById("album");

function addToAlbum(){
    let sticker = drawSticker();
    let rank = drawRank();
    console.log(sticker);
    counter = counter + 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}



let btn  = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);
