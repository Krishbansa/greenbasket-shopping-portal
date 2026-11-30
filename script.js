const products = [
    { id: 1, name: "Apple", price: 120 },
    { id: 2, name: "Banana", price: 60 },
    { id: 3, name: "Tomato", price: 40 }
];

function addToCart(id) {

    const qty = parseInt(
        document.getElementById(`qty-${id}`).value
    );

    if (isNaN(qty) || qty < 1) {
        alert("Enter a valid quantity");
        return;
    }

    const product =
        products.find(p => p.id === id);

    let cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    const existingItem =
        cart.find(item => item.name === product.name);

    if (existingItem) {

        existingItem.quantity += qty;

        existingItem.amount =
            existingItem.price *
            existingItem.quantity;

    } else {

        cart.push({
            name: product.name,
            price: product.price,
            quantity: qty,
            amount: product.price * qty
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(product.name + " added to cart");
}

function loadCart() {

    const cartBody =
        document.getElementById("cartBody");

    if (!cartBody) return;

    let cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    cartBody.innerHTML = "";

    if (cart.length === 0) {

        cartBody.innerHTML = `
        <tr>
            <td colspan="4">Cart is Empty</td>
        </tr>
        `;

        document.getElementById("subtotal").innerText =
            "Rs. 0";

        document.getElementById("discount").innerText =
            "Rs. 0";

        document.getElementById("total").innerText =
            "Rs. 0";

        return;
    }

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.amount;

        cartBody.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>${item.quantity}</td>
            <td>${item.amount}</td>
        </tr>
        `;
    });

    let discount = 0;

    if (subtotal >= 500) {
        discount = subtotal * 0.10;
    }

    let finalPayable =
        subtotal - discount;

    document.getElementById("subtotal")
        .innerText = "Rs. " + subtotal;

    document.getElementById("discount")
        .innerText = "Rs. " + discount;

    document.getElementById("total")
        .innerText = "Rs. " + finalPayable;
}

function clearCart() {

    localStorage.removeItem("cart");

    loadCart();

    alert("Cart cleared successfully");
}

window.onload = loadCart;