const contactForm = document.querySelector(".contact-form");
const contactMessage = document.querySelector(".contact-message");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    contactMessage.textContent = "Thank you for your message!";
    contactForm.reset();
});
