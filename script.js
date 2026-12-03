
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const message = document.getElementById("message");

// Show and hide password
togglePassword.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    togglePassword.textContent = "Hide";
  } else {
    password.type = "password";
    togglePassword.textContent = "Show";
  }
});

// Password strength checker
password.addEventListener("input", function () {
  const value = password.value;
  let strength = 0;

  if (value.length >= 8) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[^A-Za-z0-9]/.test(value)) strength++;

  if (value.length === 0) {
    strengthBar.style.width = "0";
    strengthText.textContent = "";
  } else if (strength <= 1) {
    strengthBar.style.width = "25%";
    strengthBar.style.background = "red";
    strengthText.textContent = "Weak Password";
  } else if (strength <= 3) {
    strengthBar.style.width = "60%";
    strengthBar.style.background = "orange";
    strengthText.textContent = "Medium Password";
  } else {
    strengthBar.style.width = "100%";
    strengthBar.style.background = "green";
    strengthText.textContent = "Strong Password";
  }
});

// Login form validation
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const emailValue = email.value.trim();
  const passwordValue = password.value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  message.textContent = "";

  if (!emailPattern.test(emailValue)) {
    document.getElementById("emailError").textContent =
      "Please enter a valid email address.";
    return;
  }

  if (passwordValue.length < 8) {
    document.getElementById("passwordError").textContent =
      "Password must contain at least 8 characters.";
    return;
  }

  sessionStorage.setItem("loggedIn", "true");
  sessionStorage.setItem("userEmail", emailValue);

  message.style.color = "green";
  message.textContent = "Login Successful! Welcome " + emailValue;
});

// Restore session
if (sessionStorage.getItem("loggedIn") === "true") {
  message.style.color = "green";
  message.textContent =
    "Welcome back " + sessionStorage.getItem("userEmail");
}
