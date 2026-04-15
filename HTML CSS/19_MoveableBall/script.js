const leftButton = document.querySelector(".left-btn");
const rightButton = document.querySelector(".right-btn");
const ball = document.querySelector(".ball");

leftButton.addEventListener("click", () => {
    ball.classList.toggle("move-left");
});

rightButton.addEventListener("click", () => {
    ball.classList.toggle("move-right");
});

ball.addEventListener("animationend", () => {
    ball.classList.remove("move-left", "move-right", "curve");
});
