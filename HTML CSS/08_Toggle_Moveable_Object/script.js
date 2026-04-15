const moveableObject = document.querySelector(".moveable-object");
const leftButton = document.querySelector(".controller-btn:nth-child(1)");
const rightButton = document.querySelector(".controller-btn:nth-child(2)");

const xAxisMoveLeft = 
`@keyframes xAxisMoveLeft {
    0% { 
        transform: translate(0, 0);
    }
    50% {
        transform: translate(-200%, 0);
    }
    100% { 
        transform: translate(0, 0);
    }
}`;

const xAxisMoveRight = 
`@keyframes xAxisMoveRight {
    0% {
        transform: translate(0, 0);
    }
    50% {
        transform: translate(200%, 0);
    }
    100% {
        transform: translate(0, 0);
    }
}`;

const style = document.createElement("style");
style.type = "text/css";
style.innerHTML = xAxisMoveLeft + xAxisMoveRight;
document.head.appendChild(style);

leftButton.addEventListener("click", ()=> {
    leftButton.disabled = true;
    leftButton.style.transform = "scale(0.9)";
    setTimeout(()=> {
        leftButton.style.transform = "scale(1)";
        leftButton.disabled = false;
    }, 200);
 
    moveableObject.style.animation = "none";
    moveableObject.offsetHeight;
    moveableObject.style.animation = "xAxisMoveLeft 0.8s ease-in";
});

rightButton.addEventListener("click", ()=> {
    rightButton.disabled = true;
    rightButton.style.transform = "scale(0.9)";
    setTimeout(()=> {
        rightButton.style.transform = "scale(1)";
        rightButton.disabled = false;

    }, 200);

    moveableObject.style.animation = "";
    moveableObject.offsetHeight;
    moveableObject.style.animation = "xAxisMoveRight 0.8s ease-in";
});