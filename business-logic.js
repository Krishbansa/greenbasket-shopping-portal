function calculateAmount(price, quantity) {
    if (quantity <= 0) {
        throw new Error("Invalid quantity");
    }

    return price * quantity;
}

function calculateCartTotal(amounts) {
    return amounts.reduce((sum, amount) => sum + amount, 0);
}

function calculateFinalPayable(subtotal) {

    let discount = 0;

    if (subtotal >= 500) {
        discount = subtotal * 0.10;
    }

    return subtotal - discount;
}

module.exports = {
    calculateAmount,
    calculateCartTotal,
    calculateFinalPayable
};