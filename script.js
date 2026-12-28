// Order: triangle, circle, square
const CORRECT_CODE = [5, 8, 3];
const THINKING_MS = 3900;
const CONFETTI_COLORS = ["#f4a7b9", "#f2c14e", "#7ec8b8", "#7eb6d9", "#2f5d56", "#fff4d6"];

const form = document.getElementById("code-form");
const submitButton = document.getElementById("submit");
const digits = [...document.querySelectorAll(".digit")];
const message = document.getElementById("message");
const digitGroup = document.querySelector(".digits");
const confettiLayer = document.getElementById("confetti");

let isChecking = false;

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message show ${type}`;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}

function setFormLocked(locked) {
    isChecking = locked;
    submitButton.disabled = locked;
    digits.forEach((input) => {
        input.disabled = locked;
    });
}

function clearDigits() {
    digits.forEach((input) => {
        input.value = "";
    });
}

function celebrate() {
    document.body.classList.add("success");
    digitGroup.classList.add("success-pop");
    showMessage("Goed gedaan!", "ok");

    confettiLayer.replaceChildren();

    for (let i = 0; i < 48; i += 1) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.setProperty("--x", `${(Math.random() * 100).toFixed(2)}vw`);
        piece.style.setProperty("--delay", `${(Math.random() * 0.45).toFixed(2)}s`);
        piece.style.setProperty("--duration", `${(1.8 + Math.random() * 1.4).toFixed(2)}s`);
        piece.style.setProperty("--size", `${(7 + Math.random() * 10).toFixed(1)}px`);
        piece.style.setProperty("--spin", `${(Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 540)}deg`);
        piece.style.setProperty("--drift", `${(-40 + Math.random() * 80).toFixed(1)}px`);
        piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        confettiLayer.appendChild(piece);
    }

    window.setTimeout(() => {
        confettiLayer.replaceChildren();
    }, 3600);
}

function onlyDigit(value) {
    return value.replace(/\D/g, "").slice(0, 1);
}

digits.forEach((input, index) => {
    input.addEventListener("input", () => {
        if (isChecking) return;

        clearMessage();
        input.value = onlyDigit(input.value);

        if (input.value && index < digits.length - 1) {
            digits[index + 1].focus();
        }
    });

    input.addEventListener("keydown", (event) => {
        if (isChecking) return;

        if (event.key === "Backspace" && !input.value && index > 0) {
            digits[index - 1].focus();
        }
    });

    input.addEventListener("paste", (event) => {
        event.preventDefault();
        if (isChecking) return;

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
    if (isChecking) return;

    const entered = digits.map((input) => Number(input.value));
    const isCorrect = entered.every((num, index) => num === CORRECT_CODE[index]);

    setFormLocked(true);
    showMessage("Even checken...", "thinking");

    setTimeout(() => {
        if (isCorrect) {
            celebrate();
            return;
        }

        showMessage("Helaas, die code is niet juist.", "err");
        clearDigits();
        digitGroup.classList.remove("shake");
        void digitGroup.offsetWidth;
        digitGroup.classList.add("shake");
        setFormLocked(false);
        digits[0].focus();
    }, THINKING_MS);
});
