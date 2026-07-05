
const playBtn = document.querySelector("#play-button");

playBtn.addEventListener("click", () => {
    playSketch(DEFAULT_SIZE);
});

const color = document.querySelector("#favcolor");

const DEFAULT_SIZE = 16;
let isDrawing = false;

document.addEventListener("mousedown", () => isDrawing = true);
document.addEventListener("mouseup", () => isDrawing = false);

const container = document.querySelector(".container");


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
            }

        });

        container.appendChild(grid);

    }
}

