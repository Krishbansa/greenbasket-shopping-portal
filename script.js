const products = [
    { id: 1, name: "Apple", price: 120 },
    { id: 2, name: "Banana", price: 60 },
    { id: 3, name: "Tomato", price: 40 }
];

function addToCart(id) {
    const quantityInput = document.getElementById(`qty-${id}`);
    const quantity = parseInt(quantityInput.value);

    if (isNaN(quantity) || quantity <= 0) {
        alert("Enter valid quantity");
        return;
    }

    const product = products.find(p => p.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: product.name,
        price: product.price,
        quantity: quantity,
        amount: product.price * quantity
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart");
}

function loadCart() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartBody = document.getElementById("cartBody");

    if (!cartBody) return;

    cartBody.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.amount;

        cartBody.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>${item.quantity}</td>
            <td>₹${item.amount}</td>
        </tr>
        `;
    });

    document.getElementById("total").innerText =
        "₹" + total;
}

window.onload = loadCart;