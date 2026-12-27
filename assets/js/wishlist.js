const rows = document.querySelector(".wishlist-rows");
const emptyText = document.querySelector(".wishlist-empty");

function showWishlist() {
    rows.innerHTML = "";

    wishlist.forEach(function (id) {
        const product = products.find(function (p) {
            return p.id === id;
        });

        rows.innerHTML += `
            <tr>
                <td><img src="${product.images[0]}" alt="${product.name}"></td>
                <td><a href="product-details.html?id=${id}">${product.name}</a></td>
                <td class="in-stock">IN STOCK</td>
                <td>$${product.price}</td>
                <td><button class="cart-add" data-id="${id}">ADD TO CART</button></td>
            </tr>
        `;
    });

    if (wishlist.length === 0) {
        emptyText.textContent = "Your wishlist is empty.";
    }

    document.querySelectorAll(".wishlist-rows .cart-add").forEach(function (btn) {
        btn.addEventListener("click", function () {
            addToCart(btn.dataset.id, 1);
        });
    });
}

showWishlist();
