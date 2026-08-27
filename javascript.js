const newDiv = document.createElement("div");
const buttonDiv = document.querySelector(".game");
newDiv.className="newDiv";
const gridSpace = document.querySelector(".container");
const resetButton = document.createElement("button");
resetButton.textContent="ENTER A LAYOUT";
resetButton.style.color="blue";
buttonDiv.appendChild(resetButton);




function newGrid(gridSize) {
    newDiv.replaceChildren();
    for(let i = 0; i < gridSize;i++){
        let column = document.createElement("div");
        for(let j = 0;j < gridSize; j++){
            let row = document.createElement("div");
            row.style.border = "1px solid black";
            row.style.borderRadius="10px";
            row.addEventListener("mouseenter",()=>{
                row.style.backgroundColor="red";
            })
            column.appendChild(row);
        }
        newDiv.appendChild(column);
    }
    gridSpace.replaceChildren(newDiv);
}

resetButton.addEventListener("click",()=>{
    let gridSize = window.prompt("Which grid size do you wanna play with?");
    if(gridSize>100){
        alert("Please enter a value less  than or equal to 100.");
    }
    else{
        newGrid(gridSize);
    }
});


