const brd = document.querySelector("div.board");
const sbmt = document.querySelector(".btn");
const inpt = document.querySelector(".num");
const clrInpt = document.querySelector(".color");
const clrBtn = document.querySelector(".clrBtn");
let squaresPerSide;
let squareColor = "red";

sbmt.addEventListener("click", function(e){
    brd.replaceChildren();
    squaresPerSide = inpt.value;
    if (squaresPerSide < 1){
        squaresPerSide = 8;
    }
    for (let i = 0; i < squaresPerSide; i++){
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < squaresPerSide; j++){
            const square = document.createElement("div");
            square.addEventListener("mouseenter", function(e){
                square.style.backgroundColor = squareColor;
            })
            row.appendChild(square);
        }
        brd.appendChild(row);
    }
})

clrBtn.addEventListener("click", function(e){
    squareColor = clrInpt.value;
})