const headerTop = document.querySelector(".header-top");
const headerBottom = document.querySelector(".header-bottom");
const menuBtn = document.querySelector(".menu-btn");
const menuIcon = document.querySelector(".menu-btn i");
const menu = document.querySelector(".menu");
const searchBtn = document.querySelector(".search-btn");
const searchIcon = document.querySelector(".search-btn i");
const searchBox = document.querySelector(".search-box");
const plusBtns = document.querySelectorAll(".plus-btn");

menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");
    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
});

searchBtn.addEventListener("click", function () {
    searchBox.classList.toggle("open");
    searchIcon.classList.toggle("fa-magnifying-glass");
    searchIcon.classList.toggle("fa-xmark");
});

plusBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        btn.nextElementSibling.classList.toggle("open");

        if (btn.textContent === "+") {
            btn.textContent = "-";
        } else {
            btn.textContent = "+";
        }
    });
});

window.addEventListener("scroll", function () {
    if (window.scrollY >= headerTop.offsetHeight) {
        headerBottom.classList.add("sticky");
    } else {
        headerBottom.classList.remove("sticky");
    }
});

const heroSlider = new Swiper(".hero-slider", {
    loop: true,
    effect: "fade",
    speed: 500,
    pagination: {
        el: ".hero-slider .swiper-pagination",
        clickable: true
    }
});