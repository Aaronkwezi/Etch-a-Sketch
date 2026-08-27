const newDiv = document.createElement("div");
const gridSpace = document.querySelector(".container");
gridSpace.appendChild(newDiv);

function newGrid(gridSize) {
    for(let i = 0; i < gridSize;i++){
        let column = document.createElement("div");
        for(let j = 0;j < gridSize; j++){
            let row = document.createElement("div");
            row.style.border = "2px solid black";
            column.appendChild(row);
        }
        newDiv.appendChild(column);
    }
}
newGrid(16);
