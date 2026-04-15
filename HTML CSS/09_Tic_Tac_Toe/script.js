const boxArr = document.querySelectorAll(".box");
const resetButton = document.querySelector(".reset-btn");
const winAnnouncer = document.querySelector(".win-announcement");
const h1 = document.querySelector("h1");
const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]
]

let playerTurn = "X";

function playerWon(winSymbol) {
    boxArr.forEach((box => {
        box.style.pointerEvents = "none";
    }));

    winAnnouncer.style.transform = "scale(1)";
    winAnnouncer.innerText = winSymbol + " Won";

    resetButton.style.position = "relative";

    const innerContainer = document.querySelector(".inner-container");
    innerContainer.style.transition = "all 0.5s ease"; // Expand slightly
    innerContainer.style.padding = "20px 20px 30px"; // Increase padding for expansion effect

    // Pop up the reset button
    resetButton.style.transition = "all 0.5s ease";
    resetButton.style.transform = "scale(1)";
    resetButton.style.opacity = "1";
}

boxArr.forEach((box) => {
    box.addEventListener("click", () => {
        box.innerText= playerTurn;
        box.style.transform = "scale(0.9)";
        setTimeout(() => {
            box.style.transform = "scale(1)";
        }, 120);
        box.style.pointerEvents = "none";
        
        if (playerTurn === "X")
            playerTurn = "O";
        else if (playerTurn === "O")
            playerTurn = "X";
        
        winningCombinations.forEach((combination) => {
            if (
            boxArr[combination[0]].innerText === "X" && 
            boxArr[combination[1]].innerText === "X" && 
            boxArr[combination[2]].innerText === "X") {
                playerWon("X");
            } else if (
            boxArr[combination[0]].innerText === "O" && 
            boxArr[combination[1]].innerText === "O" && 
            boxArr[combination[2]].innerText === "O") {
                playerWon("O");
            }
        });    
    });
});

resetButton.addEventListener("click", () => {
    playerTurn = "X";
    h1.innerText = "Tic Tac Toe";
    boxArr.forEach((box) => {
        box.innerText = "";
        box.style.pointerEvents = "auto";
    });
    winAnnouncer.style.transform = "scale(0)";
    winAnnouncer.innerText = "";
});