let counterScreen = document.querySelector('.counter-screen');

let countVar = 0;


document.querySelector('.btn:nth-child(1)').addEventListener('click', ()=> {
    countVar = 0;
    counterScreen.innerText = countVar;
});

document.querySelector('.btn:nth-child(2)').addEventListener('click', ()=> {
    countVar++;
    counterScreen.innerText = countVar;
});