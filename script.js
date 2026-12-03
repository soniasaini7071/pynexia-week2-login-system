
// 1. Select Contact Form
const contactForm = document.getElementById("contactForm");

// 2. Select Form Message
const formMessage = document.getElementById("formMessage");

// 3. Form Submit Event
contactForm.addEventListener("submit", function(event) {

    // Stop page reload
    event.preventDefault();

    // 4. Get Input Values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // 5. Check Empty Fields
    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill all fields.";
        formMessage.style.color = "red";
        return;
    }

    // 6. Check Email Format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email.";
        formMessage.style.color = "red";
        return;
    }

    // 7. Success Message
    formMessage.textContent = "Thank you! Form validation successful.";
    formMessage.style.color = "green";

    // 8. Reset Form
    contactForm.reset();

});
