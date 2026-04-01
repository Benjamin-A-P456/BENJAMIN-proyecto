// VARIABLES
const btnSubmit = document.getElementById("btnSubmit");
const inputText = document.getElementById("textInput") 
const titleH1 = document.getElementById("titleH1")
let stage = 0;

// Objeto
const answers = {
    "benjamin": {
        next: stage2
    },
    "reimond": {
        next: stage2
    }
}

// FUNCIONES




// EVENTOS
btnSubmit.addEventListener("click", (event) => {
    event.preventDefault();
    inputText.classList.remove("hide");
    console.log("Hola")

    // Primer click
  
})

