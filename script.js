

//Make an array of divs for the grid
const outsideContainer = document.querySelector(".container");
function makeGrid(number=16) {
const arrayOfDivs = new Array();
for (i = 0; i < (number**2); i++){
    arrayOfDivs.push("div-" + i);
}

arrayOfDivs.forEach(() => {
    const square = document.createElement("div");
    square.classList.add("square");
    let divBoxCalc = (100/Math.sqrt(arrayOfDivs.length));
    square.style.width = `${divBoxCalc}%`;
    square.style.height = `${divBoxCalc}%`;
    outsideContainer.appendChild(square);
    square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "green"
    });
    button.addEventListener("click", () => {
        outsideContainer.removeChild(square)
    });
})
}


//Make button to select number of squares
const button = document.querySelector("button");
button.addEventListener("click", () => {
    const answer = prompt("How many squares per side do you want? ");
    if (answer <= 100 && answer > 0) {
    makeGrid(answer);
    } else {
        answer = prompt("Has to be less than 100: ");
    }
})
makeGrid()






