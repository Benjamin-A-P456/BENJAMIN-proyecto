// VARIABLES
const btnSubmit = document.getElementById("btnSubmit");
const inputText = document.getElementById("textInput")
const titleH1 = document.getElementById("titleH1")
const div = document.querySelector(".containerMsg")
let stage = 0;



// Objeto
const answers = {
    "Benjamin": {
        text: "Eres Benjamin",
    },
    "Reimond": {
        text: "Eres Reimond",
    }
};

// FUNCIONES




// EVENTOS
btnSubmit.addEventListener("click", (event) => {
    event.preventDefault();
    let value = inputText.value.trim();

    // Primer click
    if (stage === 0) {
        stage = 1;
        titleH1.textContent = "What's your name?"
        inputText.classList.remove("hide");
        btnSubmit.value = "Submit";
        return;
    }
    // Primer nivel
    if (stage === 1) {
        if (answers[value]) {
            stage = 2;
            div.innerHTML = `<h2 class="menssageCorrect">Correct!</h2>`
            setTimeout(() => {
                div.innerHTML = ``
            }, 2000); // 2 segundos
            
        } else if (value === "") {
            div.innerHTML = `<h2 class="menssageIncorrect">You need to insert a value!</h2>`
            console.log("Nothing")
        } else {

            div.innerHTML = `<h2 class="menssageIncorrect">Incorrect! The owner isn't ${value}</h2>`
        }
    }
    // Segundo nivel
    if (stage === 2) {
        if (answers[value]) {

        }
    }

})

