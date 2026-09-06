const CORRECT_CODE = [1, 2, 3, 4];

const form = document.getElementById("code-form");
const digits = [...document.querySelectorAll(".digit")];
const message = document.getElementById("message");
const digitGroup = document.querySelector(".digits");

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message show ${type}`;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}

function onlyDigit(value) {
    return value.replace(/\D/g, "").slice(0, 1);
}

digits.forEach((input, index) => {
    input.addEventListener("input", () => {
        clearMessage();
        input.value = onlyDigit(input.value);

        if (input.value && index < digits.length - 1) {
            digits[index + 1].focus();
        }
    });

    input.addEventListener("keydown", (event) => {
        if (event.key === "Backspace" && !input.value && index > 0) {
            digits[index - 1].focus();
        }
    });

    input.addEventListener("paste", (event) => {
        event.preventDefault();
        clearMessage();

        const pasted = (event.clipboardData || window.clipboardData)
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, digits.length);

        pasted.split("").forEach((char, offset) => {
            const target = digits[index + offset];
            if (target) {
                target.value = char;
            }
        });

        const nextEmpty = digits.find((digit) => !digit.value);
        (nextEmpty || digits[digits.length - 1]).focus();
    });
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const entered = digits.map((input) => Number(input.value));
    const isCorrect = entered.every((num, index) => num === CORRECT_CODE[index]);

    if (isCorrect) {
        showMessage("Juist! De code klopt.", "ok");
        return;
    }

    showMessage("Helaas, die code is niet juist.", "err");
    digitGroup.classList.remove("shake");
    void digitGroup.offsetWidth;
    digitGroup.classList.add("shake");
});
