const heroSlider = new Swiper(".hero-slider", {
    loop: true,
    effect: "fade",
    speed: 500,
    pagination: {
        el: ".hero-slider .swiper-pagination",
        clickable: true
    }
});

const reviewSlider = new Swiper(".review-slider", {
    speed: 500,
    pagination: {
        el: ".review-slider .swiper-pagination",
        clickable: true
    }
});

const newsletterForm = document.querySelector(".newsletter-form");
const newsletterMessage = document.querySelector(".newsletter-message");

newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    newsletterMessage.textContent = "Thank you for subscribing!";
    newsletterForm.reset();
});
