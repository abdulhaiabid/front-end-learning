const loginButton = document.querySelector(".login-btn");
const loginContainer = document.querySelector(".login-container");

loginButton.addEventListener("click", () => {
    loginContainer.classList.toggle("hide-login-container");
});