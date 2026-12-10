const screen = document.querySelector(".box2");
const buttons = document.querySelectorAll(".A1");
function handleInput(value) {

        if (value === "AC") {
            screen.innerText = "";
        }
        else if (value === "DEL") {
            screen.innerText = screen.innerText.slice(0, -1);
        }
        else if (value === "=") {
            try {
                screen.innerText = eval(screen.innerText);
            } catch {
                screen.innerText = "Error";
            }
        }
        else {
            screen.innerText += value;
        }
    }

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            handleInput(button.innerText);
        });
    });

    document.addEventListener("keydown", (event) => {
        const key = event.key;
        if ((key >= "0" && key <= "9") || ["*", "+","-","%","/","."].includes(key))  {
            handleInput(key);
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleInput("=");
    }
    else if (key === "Backspace") {
        handleInput("DEL");
    }
    else if (key === "Escape") {
        handleInput("AC");
    }
});