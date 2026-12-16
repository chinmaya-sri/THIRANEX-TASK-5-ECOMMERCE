let cart = JSON.parse(localStorage.getItem("shopease-cart")) || [];

export function getCart() {
    return cart;
}

export function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
}

export function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

export function getCartCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

function saveCart() {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
}