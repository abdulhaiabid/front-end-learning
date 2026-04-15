const formActivatorButton = document.querySelector(".outer-container > .btn");
/*const form1ToggleBtn = document.querySelector(".form-1 .btn-div button:nth-child(1)");
const form2ToggleBtn = document.querySelector(".form-2 .btn-div button:nth-child(1)");*/
const formToggleBtn = document.querySelectorAll(".toggle-form-btn");
const formCloseBtn = document.querySelectorAll(".close-form-btn");

const form1 = document.querySelector(".form-1");
/*const form2 = document.querySelector(".form-2");*/

const forms = document.querySelectorAll(".form-1, .form-2");

formActivatorButton.addEventListener("click", ()=> {
	formActivatorButton.style.display = "none";
	form1.classList.add("form-show");
	form1.classList.remove("form-remove-animation");
	forms[1].classList.add("form-remove-animation");
});

formToggleBtn.forEach((el)=> {
	el.addEventListener("click", ()=> {
		forms.forEach((form)=> {
			form.classList.toggle("form-show");
			if (form.classList.contains("form-remove-animation")) {
				form.classList.remove("form-remove-animation");
			} else {
				form.classList.add("form-remove-animation");
			}
		});
	})
});
// form.classList.toggle("form-remove-animation");
/*form1ToggleBtn.addEventListener("click", ()=> {
	form1.classList.remove("form-show");
	form2.classList.add("form-show");
});

form2ToggleBtn.addEventListener("click", ()=> {
	form1.classList.add("form-show");
	form2.classList.remove("form-show");
});*/

formCloseBtn.forEach((el)=> {
	el.addEventListener("click", ()=> {
	formActivatorButton.style.display = "block";
	forms.forEach((form)=> {
		form.classList.remove("form-show");
		form.classList.add("form-remove-animation");
        // forms[0].classList.remove("form-remove-animation");
        // forms[1].classList.add("form-remove-animation");
	});
});
});