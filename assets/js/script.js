const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
const searchBtn = document.querySelector(".search-btn");
const searchBox = document.querySelector(".search-box");

menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");
    searchBox.classList.remove("open");
});

searchBtn.addEventListener("click", function () {
    searchBox.classList.toggle("open");
    menu.classList.remove("open");
});
const plusBtns = document.querySelectorAll(".plus-btn");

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