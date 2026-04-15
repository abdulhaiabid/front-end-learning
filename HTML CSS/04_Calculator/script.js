const btnVal = document.querySelectorAll('.btn');
const screenText = document.querySelector('.screen-text');

console.dir(screenText);

let func = () => {
    console.log(btnVal);
}
// btnVal.addEventListener('click', func);

function bracketNotExist(str) {
    let left = str.split('(').length - 1;
    let right = str.split(')').length - 1;

    return left <= right;
}

btnVal.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.innerText === "AC") {
            screenText.innerText = '';
        } else if (screenText.innerText.length > 16) {
            return;
        } else if (button.innerText === '.' && screenText.innerText.includes('.')) {
            return;            
        } else if (button.innerText === ')' && bracketNotExist(screenText.innerText)) {
            return;
        } else if (button.innerText === 'DEL') {
            screenText.innerText = screenText.innerText.slice(0, -1);
        } else if (button.innerText === '=') {
            if (button.innerText === '=' && screenText. innerText.includes("=")) {
            return;  
            } else {
                try {
                    screenText.innerText = eval(screenText.innerText);
                } catch {
                    screenText.innerText = "Error";
                }
            }
        } else {
            screenText.innerText += button.innerText;
        }

        console.log(button.innerText + ' Button clicked!');
    });

    
});