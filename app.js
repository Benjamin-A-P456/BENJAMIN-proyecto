// VARIABLES
const btnSubmit = document.getElementById("btnSubmit");
const inputText = document.getElementById("textInput") 
const titleH1 = document.getElementById("titleH1")
let personalData = inputText.value 
// FUNCIONES
const stage1 = () =>
    titleH1.textContent = "What's your name?"
    done? stage2() : alert("Intenta de nuevo")

const stage2 = () => {
    titleH1.textContent = "How old are you?"
}
    



// EVENTOS
btnSubmit.addEventListener("click", (event) => {
    event.preventDefault();
    
    if (inputText.matches(".hide")) {
        inputText.classList.toggle("hide");
    }
    btnSubmit.value = "Submit";
    stage1()
    
    
    switch (inputText.value) {
        case "Benjamin":
            inputText.value = "";
            stage2()
            alert("Eres Benjamin");
            break;

        case "Reimond":
            inputText.value = "";
            stage2()
            alert("Eres Reimond");
            break;
            
        case "":
            inputText.value = "";
            break;

        default:
            inputText.value = "";
            alert("Tú no eres nadie");
            break;
    }
})

