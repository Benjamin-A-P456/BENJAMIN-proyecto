// VARIABLES
const btnSubmit = document.getElementById("btnSubmit");
const inputText = document.getElementById("textInput")
const titleH1 = document.getElementById("titleH1")
const div = document.querySelector(".containerMsg")

let stage = 0;

let player = {
    name: "",
    age: null,
    love: ""
}


// Objeto
const answers = {
    "Benjamin": {
        text: "Eres Benjamin",
    },
    "Reimond": {
        text: "Eres Reimond",
    }
};
const loveAnswers = {
    Benjamin: ["Ximena", "Nayeli", "Emilia", "Nobody", "Reimond"],
    Reimond: ["Milena", "Loayza", "Ismail", "Elena", "Benjamin"]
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
        player.name = value;

        if (answers[value]) {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageCorrect">Correct!</h2>`
            titleH1.textContent = "How old are you?"
            setTimeout(() => {
                stage = 2
                div.innerHTML = ``
            }, 2000); // 2 segundos

        } else if (value === "") {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">You need to insert a value!</h2>`
        } else {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">Incorrect! The owner isn't ${value}</h2>`
        }
    }
    // Segundo nivel
    if (stage === 2) {
        let age = Number(value);

        if (value === "") {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">Write something</h2>`
        } else if (isNaN(age)) {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">That is not a number</h2>`
        } else if (age < 0) {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">Age can't be negative</h2>`
        } else if (age > 120) {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">That's too much 💀</h2>`
        } else if (age === 17) {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageCorrect">Correct!</h2>`
            player.age = age;
            titleH1.textContent = "Who do you love?"
            setTimeout(() => {
                stage = 3;
                div.innerHTML = ``
            }, 2000); // 2 segundos
        } else {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">Incorrect age</h2>`
        }
    }
    // Nivel 3
    if (stage === 3) {
        let name = player.name;
        let love = value;
        let validAnswers = loveAnswers[name];

        if (validAnswers.includes(love)) {

            // BENJAMIN
            if (name === "Benjamin") {

                if (love === "Ximena") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">Is she the one?</h2>`;
                } else if (love === "Nayeli") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">The owner loved her in 2024!</h2>`;
                } else if (love === "Emilia") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">In 2023, it was everything!</h2>`;
                } else if (love === "Nobody") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageCorrect">Correct!</h2>`;
                    window.open("https://www.youtube.com/@benlubean8063", "_blank");
                    localStorage.setItem("playerName", player.name);
                    window.location.href = "final.html";
                } else if (love === "Reimond") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">WTF BRO💀💀💀</h2>`;
                    window.open("https://www.youtube.com/watch?v=gGBjFVXLbyE", "_blank");
                }

            }

            // REIMOND
            if (name === "Reimond") {

                if (love === "Milena") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageCorrect">Correct!</h2>`;
                    window.open("https://www.youtube.com/@ReyInkYT", "_blank");
                    localStorage.setItem("playerName", player.name);
                    window.location.href = "final.html";
                } else if (love === "Loayza") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">At least you tried...</h2>`;
                    window.open("https://www.instagram.com/p/DQQZAg9jVmf/", "_blank");
                } else if (love === "Ismail") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">Just due to the pool!</h2>`;
                } else if (love === "Elena") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">Really bro?</h2>`;
                } else if (love === "Benjamin") {
                    inputText.value = "";
                    div.innerHTML = `<h2 class="menssageIncorrect">WTF BRO💀💀💀</h2>`;
                    window.open("https://www.youtube.com/watch?v=gGBjFVXLbyE", "_blank");
                }

            }

        } else if (love === "") {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">Write to someone!</h2>`
        } else {
            inputText.value = "";
            div.innerHTML = `<h2 class="menssageIncorrect">The owner doesn't love ${love}</h2>`
        }
    }

})

