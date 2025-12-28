const firstSection = document.querySelector(".newsletter-wrapper");
const lastSection = document.querySelector(".success-message");
const btn = document.querySelector(".newsletter-wrapper button");
const input = document.querySelector(".email-input-wrapper input");
const errorMsg = document.querySelector(".email-input-wrapper p");
const btn2 = document.querySelector(".success-message button");
const emailSpan = document.querySelector(".success-message p span");

const inputReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/i;

btn.addEventListener("click", () => {
    const email = input.value.trim();

    clearError();

    if (email === "") {
        showError("Email is required");
        return;
    }

    if (!inputReg.test(email)) {
        showError("Valid email required");
        return;
    }

    firstSection.classList.add("is-hidden");
    lastSection.classList.remove("is-hidden");
    emailSpan.textContent = email + ".";
});

btn2.addEventListener("click", () => {
    lastSection.classList.add("is-hidden");
    firstSection.classList.remove("is-hidden");
    clearError();
    input.value = "";
});

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove("is-hidden");
    input.classList.add("error");
}

function clearError() {
    errorMsg.classList.add("is-hidden");
    input.classList.remove("error");
}






