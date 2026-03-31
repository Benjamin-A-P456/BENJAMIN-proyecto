// VARIABLES
const btnSubmit = document.getElementById("btnSubmit");
const inputText = document.getElementById("textInput") 
// FUNCIONES
const newInterview = 


// EVENTOS
btnSubmit.addEventListener("click", (event) => {
    event.preventDefault();
    
    if (inputText.matches(".hide")) {
        inputText.classList.toggle("hide");
    }
    btnSubmit.value = "Submit";

})

