const form = document.getElementById("authForm");
const toggleForm = document.getElementById("toggleForm");
const formTitle = document.getElementById("formTitle");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const strengthText = document.getElementById("strengthText");
const togglePassword = document.getElementById("togglePassword");

let isLogin = false;

/* ---------- TOGGLE LOGIN / SIGNUP ---------- */
toggleForm.addEventListener("click", () => {
    isLogin = !isLogin;
    formTitle.textContent = isLogin ? "Login" : "Signup";
    toggleForm.textContent = isLogin ? "Signup" : "Login";
    username.parentElement.style.display = isLogin ? "none" : "block";
});

/* ---------- SHOW / HIDE PASSWORD ---------- */
togglePassword.addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
});

/* ---------- PASSWORD STRENGTH ---------- */
password.addEventListener("input", () => {
    const value = password.value;
    let strength = "Weak";

    if (value.length >= 8 && /[A-Z]/.test(value) && /\d/.test(value)) {
        strength = "Strong";
    } else if (value.length >= 6) {
        strength = "Medium";
    }

    strengthText.textContent = `Strength: ${strength}`;
});

/* ---------- FORM SUBMIT ---------- */
form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;

    if (!isLogin && username.value.trim() === "") {
        showError(username, "Username required");
        valid = false;
    }

    if (!validateEmail(email.value)) {
        showError(email, "Invalid email");
        valid = false;
    }

    if (!validatePassword(password.value)) {
        showError(password, "Password must be 8+ chars, 1 uppercase, 1 number");
        valid = false;
    }

    if (valid) {
        alert(isLogin ? "Login successful" : "Signup successful");
        form.reset();
        strengthText.textContent = "";
    }
});

/* ---------- HELPERS ---------- */
function showError(input, message) {
    input.parentElement.querySelector(".error").textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
    return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}
