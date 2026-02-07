function toggleContent(card) {
    const p = card.querySelector("p");
    p.style.display = p.style.display === "block" ? "none" : "block";
}
document.querySelectorAll('.achievement-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
    });
});
document.querySelectorAll('.training-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
    });
});
// EMAIL CHECK
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// REGISTER FORM
function validateRegister() {
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value.trim();

    if (name === "") {
        alert("Please enter full name");
        return false;
    }

    if (!isValidEmail(email)) {
        alert("Enter valid email");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    alert("Register form validated successfully");
    return false; // backend connect ayyaka true cheyyi
}

// SIGN IN FORM
function validateSignin() {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (!isValidEmail(email)) {
        alert("Enter valid email");
        return false;
    }

    if (password === "") {
        alert("Password cannot be empty");
        return false;
    }

    alert("Sign in validated successfully");
    return false;
}

// CONTACT FORM
function validateContact() {
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (name === "") {
        alert("Enter your name");
        return false;
    }

    if (!isValidEmail(email)) {
        alert("Enter valid email");
        return false;
    }

    if (message.length < 10) {
        alert("Message must be at least 10 characters");
        return false;
    }

    alert("Message validated successfully");
    return false;
}
