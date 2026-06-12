
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#winner");
let newBtn = document.querySelector(".new-btn");

let turnO = true;
const winPattern =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]

const resetGame = () => {
    turnO = true;
    enableBox();
    msgContainer.classList.add("hide");
};



boxes.forEach( (box) => {
    box.addEventListener("click", () => {
        console.log("box is clicked");
        if(turnO) {
            box.innerText="O";
            turnO = false;

        }else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    })
}
);

const enableBox = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const disableBox = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulation,The winner is ${winner} `;
    msgContainer.classList.remove("hide");
    disableBox();
}

const checkWinner = () => {
    let isWinner = false;

    for(let winner of winPattern) {
        let val1 = boxes[winner[0]].innerText;
        let val2 = boxes[winner[1]].innerText;
        let val3 = boxes[winner[2]].innerText;

        if(val1 != "" && val2 != "" && val3 != "") {
            if(val1 === val2 && val1 === val3) {
                isWinner = true;
                showWinner(val1);
                return;
            }
        }
    }

    // Draw check
    let filledBoxes = 0;
    for(let box of boxes) {
        if(box.innerText !== "") {
            filledBoxes++;
        }
    }

    if(filledBoxes === 9 && !isWinner) {
        alert("Match Draw!");
        resetGame();
    }
};

newBtn.addEventListener("click" , resetGame);
resetbtn.addEventListener("click" , resetGame);
