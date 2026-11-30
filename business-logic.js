function calculateAmount(price, quantity) {
    if (quantity <= 0 || !Number.isInteger(quantity)) {
        throw new Error("Invalid quantity");
    }

    return price * quantity;
}

function calculateCartTotal(amounts) {
    if (!amounts || amounts.length === 0) {
        return 0;
    }

    return amounts.reduce((sum, amount) => sum + amount, 0);
}

module.exports = {
    calculateAmount,
    calculateCartTotal
};