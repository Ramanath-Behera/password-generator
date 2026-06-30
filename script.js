const password = document.getElementById("password");
const copyBtn = document.getElementById("copy");
const generateBtn = document.getElementById("generate");

const slider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

// Character sets
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const nums = "0123456789";
const sym = "!@#$%^&*()_+{}[]<>?/";

// Update slider value
lengthValue.textContent = slider.value;

slider.addEventListener("input", function () {
    lengthValue.textContent = slider.value;
});

// Generate password
generateBtn.addEventListener("click", function () {

    let chars = "";

    if (uppercase.checked) chars += upper;
    if (lowercase.checked) chars += lower;
    if (numbers.checked) chars += nums;
    if (symbols.checked) chars += sym;

    if (chars.length === 0) {
        alert("Please select at least one option.");
        return;
    }

    let result = "";

    for (let i = 0; i < slider.value; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        result += chars[randomIndex];
    }

    password.value = result;
});

// Copy password
copyBtn.addEventListener("click", function () {

    if (password.value === "") {
        alert("Generate a password first.");
        return;
    }

    navigator.clipboard.writeText(password.value)
        .then(function () {
            alert("Password Copied!");
        })
        .catch(function () {
            alert("Copy failed.");
        });

});