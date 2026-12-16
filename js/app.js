import { products } from "./products.js";

import {
    getCart,
    addToCart,
    removeFromCart,
    getCartCount,
    getCartTotal
} from "./cart.js";

import {
    addRoute,
    navigate,
    initRouter
} from "./router.js";

const app = document.getElementById("app");
const cartCount = document.getElementById("cart-count");

function updateCartCount() {
    cartCount.textContent = getCartCount();
}

function renderHome() {
    app.innerHTML = `
        <section class="hero">
            <h1>Welcome to ShopEase</h1>
            <p>Discover amazing products at affordable prices.</p>
            <a href="#products" class="button">Explore Products</a>
        </section>

        <section class="container">
            <h2 class="section-title">Why Shop With Us?</h2>
            <p style="text-align:center;">
                Discover quality products, simple shopping and a convenient experience.
            </p>
        </section>
    `;
}

function renderProducts() {
    app.innerHTML = `
        <section class="container">
            <h2 class="section-title">Our Products</h2>

            <div class="controls">
                <input type="text" id="search-input" placeholder="Search products...">

                <select id="category-filter">
                    <option value="all">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home">Home</option>
                </select>
            </div>

            <div id="product-grid" class="product-grid"></div>
        </section>
    `;

    const searchInput = document.getElementById("search-input");
    const categoryFilter = document.getElementById("category-filter");
    const productGrid = document.getElementById("product-grid");

    function displayProducts() {
        const search = searchInput.value.toLowerCase();
        const category = categoryFilter.value;

        const filteredProducts = products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(search);
            const matchesCategory =
                category === "all" || product.category === category;

            return matchesSearch && matchesCategory;
        });

        productGrid.innerHTML = filteredProducts.length
            ? filteredProducts.map(product => `
                <article class="product-card">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.category}</p>
                        <p class="price">₹${product.price}</p>
                        <button class="details-btn" data-id="${product.id}">
                            View Details
                        </button>
                        <button class="add-btn" data-id="${product.id}">
                            Add to Cart
                        </button>
                    </div>
                </article>
            `).join("")
            : `<p class="empty-message">No products found.</p>`;
    }

    searchInput.addEventListener("input", displayProducts);
    categoryFilter.addEventListener("change", displayProducts);

    productGrid.addEventListener("click", event => {
        const detailsButton = event.target.closest(".details-btn");
        const addButton = event.target.closest(".add-btn");

        if (detailsButton) {
            navigate(`product/${detailsButton.dataset.id}`);
        }

        if (addButton) {
            const product = products.find(
                item => item.id === Number(addButton.dataset.id)
            );

            if (product) {
                addToCart(product);
                updateCartCount();
                addButton.textContent = "Added!";
            }
        }
    });

    displayProducts();
}

function renderProductDetails() {
    const productId = Number(window.location.hash.split("/")[1]);
    const product = products.find(item => item.id === productId);

    if (!product) {
        app.innerHTML = `<section class="container"><p>Product not found.</p></section>`;
        return;
    }

    app.innerHTML = `
        <section class="container">
            <article class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <p class="price">₹${product.price}</p>
                    <button id="detail-add-btn">Add to Cart</button>
                    <a href="#products" class="button">Back to Products</a>
                </div>
            </article>
        </section>
    `;

    document.getElementById("detail-add-btn").addEventListener("click", () => {
        addToCart(product);
        updateCartCount();
        navigate("cart");
    });
}

function renderCart() {
    const cart = getCart();

    app.innerHTML = `
        <section class="container">
            <h2 class="section-title">Shopping Cart</h2>

            <div id="cart-items">
                ${cart.length ? cart.map(item => `
                    <div class="cart-item">
                        <div>
                            <h3>${item.name}</h3>
                            <p>₹${item.price} × ${item.quantity}</p>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">
                            Remove
                        </button>
                    </div>
                `).join("") : `<p class="empty-message">Your cart is empty.</p>`}
            </div>

            <h3>Total: ₹${getCartTotal()}</h3>
            <a href="#products" class="button">Continue Shopping</a>
        </section>
    `;

    app.querySelectorAll(".remove-btn").forEach(button => {
        button.addEventListener("click", () => {
            removeFromCart(Number(button.dataset.id));
            updateCartCount();
            renderCart();
        });
    });
}

function renderNotFound() {
    app.innerHTML = `
        <section class="container">
            <h2>Page Not Found</h2>
            <a href="#home" class="button">Go Home</a>
        </section>
    `;
}

addRoute("home", renderHome);
addRoute("products", renderProducts);
addRoute("product", renderProductDetails);
addRoute("cart", renderCart);
addRoute("not-found", renderNotFound);

updateCartCount();
initRouter();