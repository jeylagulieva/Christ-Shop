const id = new URLSearchParams(window.location.search).get("id") || "1";

const product = products.find(function (item) {
    return item.id === id;
});

const bigImage = document.querySelector(".big-image");
const smallImages = document.querySelector(".small-images");
const count = document.querySelector(".count");
const minusBtn = document.querySelector(".minus-btn");
const moreBtn = document.querySelector(".more-btn");

document.querySelector(".details-name").textContent = product.name;
document.querySelector(".details-price").textContent = "$" + product.price;
document.querySelector(".details-text").textContent = product.text;
bigImage.src = product.images[0];

product.images.forEach(function (image) {
    const smallImage = document.createElement("img");
    smallImage.src = image;
    smallImages.append(smallImage);

    smallImage.addEventListener("click", function () {
        bigImage.src = image;
    });
});

let number = 1;

moreBtn.addEventListener("click", function () {
    number = number + 1;
    count.textContent = number;
});

minusBtn.addEventListener("click", function () {
    if (number > 1) {
        number = number - 1;
        count.textContent = number;
    }
});

document.querySelector(".details-cart").addEventListener("click", function () {
    addToCart(id, number);
});

const detailsHeart = document.querySelector(".details-heart");

if (wishlist.includes(id)) {
    detailsHeart.classList.add("active");
}

detailsHeart.addEventListener("click", function () {
    changeWishlist(id);
    detailsHeart.classList.toggle("active");
});
