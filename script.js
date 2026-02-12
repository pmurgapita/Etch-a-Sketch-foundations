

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
    let opacity = 1;
    square.addEventListener("mouseover", () => {
        square.style.backgroundColor = getColor();
        opacity -= 0.1;
        square.style.opacity = opacity;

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

function getColor () {
    let color = "#";
    let number = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    for (i = 0; i < 6; i++) {
        color += number[Math.floor(Math.random()*16)];
    }
    return color;
}
getColor();






