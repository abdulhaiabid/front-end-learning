const taskInputField = document.querySelector("#task-input-field");
const addBtn = document.querySelector("#add-task-btn");
const test = document.querySelector(".test");
const listContainer = document.querySelector(".tasks-conatiner");

function addNewTask () {
    if (taskInputField.value.trim() !== "") {
        let listItem = document.createElement("li");
        // listItem.innerText = taskInputField.value;
        listItem.innerHTML = `<span class="task-text">${taskInputField.value}<span>`;
        listItem.innerHTML += `<span class="cross-icon">&#xD7</span>`;
        listContainer.appendChild(listItem);
        taskInputField.value = "";
    }
}

addBtn.addEventListener("click", addNewTask);

taskInputField.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        addNewTask();
    }
});

// listContainer.addEventListener("click", (event) => {
//     if (event.target.tagName === "LI") {
//         event.target.classList.toggle("checked");
//     }
// });

listContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("task-text")) {
        event.target.classList.toggle("checked");
    }
});

listContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("cross-icon")) {
        event.target.parentElement.remove();
    }
});
