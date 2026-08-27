const newDiv = document.createElement("div");
newDiv.className="newDiv";
const gridSpace = document.querySelector(".container");


function newGrid(gridSize) {
    for(let i = 0; i < gridSize;i++){
        let column = document.createElement("div");
        for(let j = 0;j < gridSize; j++){
            let row = document.createElement("div");
            row.style.border = "1px solid black";
            row.style.borderRadius="10px";
            column.appendChild(row);
        }
        newDiv.appendChild(column);
        gridSpace.appendChild(newDiv);
    }
}

newGrid(20);
