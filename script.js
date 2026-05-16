// script.js

const screen = document.getElementById("screen");

function appendValue(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = "";
}

function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {

        let expression = screen.value
            .replace(/÷/g, "/")
            .replace(/×/g, "*");

        screen.value = eval(expression);

    } catch (error) {
        screen.value = "Error";
    }
}

/* Keyboard Support */

document.addEventListener("keydown", function(event){

    const key = event.key;

    if(!isNaN(key) || "+-*/.%()".includes(key)){
        appendValue(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        deleteLast();
    }

    else if(key === "Escape"){
        clearScreen();
    }
});