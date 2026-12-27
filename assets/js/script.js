const headerTop = document.querySelector(".header-top");
const headerBottom = document.querySelector(".header-bottom");
const menuBtn = document.querySelector(".menu-btn");
const menuIcon = document.querySelector(".menu-btn i");
const menu = document.querySelector(".menu");
const blogLink = document.querySelector('.menu a[href="index.html#blog"]');
const searchBtn = document.querySelector(".search-btn");
const searchIcon = document.querySelector(".search-btn i");
const searchBox = document.querySelector(".search-box");
const plusBtns = document.querySelectorAll(".plus-btn");

menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");
    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
});

blogLink.addEventListener("click", function () {
    menu.classList.remove("open");
    menuIcon.classList.add("fa-bars");
    menuIcon.classList.remove("fa-xmark");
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

const upBtn = document.querySelector(".up-btn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        upBtn.classList.add("show");
    } else {
        upBtn.classList.remove("show");
    }
});

upBtn.addEventListener("click", function () {
    window.scrollTo(0, 0);
});

const cartBtn = document.querySelector(".cart-btn");
const cartBox = document.querySelector(".cart-box");

cartBtn.addEventListener("click", function () {
    cartBox.classList.toggle("open");
});

window.addEventListener("scroll", function () {
    cartBox.classList.remove("open");
});

const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total span");
const addBtns = document.querySelectorAll(".cart-add");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showCart() {
    let count = 0;
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function (item) {
        const product = products.find(function (p) {
            return p.id === item.id;
        });

        count = count + item.count;
        total = total + product.price * item.count;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${product.images[0]}" alt="${product.name}">
                <div>
                    <h4>${product.name}</h4>
                    <p>${item.count} x $${product.price}</p>
                </div>
                <button class="delete-btn" data-id="${item.id}"><i class="fa-regular fa-trash-can"></i></button>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cartCount.textContent = count;
    cartTotal.textContent = "$" + total;

    document.querySelectorAll(".cart-items .delete-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            removeFromCart(btn.dataset.id);
        });
    });
}

function removeFromCart(id) {
    cart = cart.filter(function (item) {
        return item.id !== id;
    });

    saveCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function addToCart(id, count) {
    const item = cart.find(function (item) {
        return item.id === id;
    });

    if (item) {
        item.count = item.count + count;
    } else {
        cart.push({ id: id, count: count });
    }

    saveCart();
}

addBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        addToCart(btn.closest(".product").dataset.id, 1);
    });
});

showCart();

const heartBtns = document.querySelectorAll(".heart-btn");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function changeWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(function (item) {
            return item !== id;
        });
    } else {
        wishlist.push(id);
    }

    saveWishlist();
}

heartBtns.forEach(function (btn) {
    const id = btn.closest(".product").dataset.id;

    if (wishlist.includes(id)) {
        btn.classList.add("active");
    }

    btn.addEventListener("click", function () {
        changeWishlist(id);
        btn.classList.toggle("active");
    });
});
