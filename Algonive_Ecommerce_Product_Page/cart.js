const cartItemsContainer = document.getElementById("cart-items");

const cartItem = JSON.parse(localStorage.getItem("cartItem"));

if (cartItem) {

    cartItemsContainer.innerHTML = `
        <div class="cart-card">
            <img src="${cartItem.image}">
            <div>
                <h2>${cartItem.name}</h2>
                <p>Color: ${cartItem.color}</p>
                <p>Size: ${cartItem.size}</p>
                <p>Quantity: ${cartItem.quantity}</p>
                <h3>₹${cartItem.price * cartItem.quantity}</h3>
            </div>
        </div>
    `;

}
else {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
}

document.getElementById("checkout-btn").addEventListener("click", () => {
    alert("Payment link has been sent to your registered phone number.");
});