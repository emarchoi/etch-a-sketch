
const container = document.querySelector(".container");
const gridSize = document.querySelector("#grid-size");

const color = document.querySelector("#color-picker");

const playBtn = document.querySelector("#play-button");
const resetBtn = document.querySelector("#reset-button");

const DEFAULT_SIZE = 16;
let isDrawing = false;
let isClear = false;

document.addEventListener("mousedown", () => isDrawing = true);
document.addEventListener("mouseup", () => isDrawing = false);

playBtn.addEventListener("click", () => {

    if(playBtn.textContent === "CLEAR"){

        document.querySelectorAll(".grid-style").forEach(grid => {
            grid.style.backgroundColor = "";
        });

        isClear = false;
        playBtn.textContent = "PLAY";
        return;
    }

    const inputSize = Number(gridSize.value);

    if (inputSize <= 0 || inputSize > 100) {
        playSketch(DEFAULT_SIZE);
    } else {
        playSketch(inputSize);
    }

});

function playSketch(size) {

    container.innerHTML = "";

    const squareSize = 640 / size;

    for (let i = 0; i < (size * size); i++) {

        const grid = document.createElement("div");

        grid.style.width = `${squareSize}px`;
        grid.style.height = `${squareSize}px`;
        grid.classList.add("grid-style");

        grid.addEventListener("mouseover", () => {

            if (isDrawing) {
                grid.style.backgroundColor = color.value;

                if(!isClear){
                    isClear = true;
                    playBtn.textContent = "CLEAR";
                }
            } 

        });

        container.appendChild(grid);

    }
}

