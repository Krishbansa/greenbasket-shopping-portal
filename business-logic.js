function calculateAmount(price, quantity) {
    return price * quantity;
}

function calculateCartTotal(items) {
    return items.reduce((sum, item) => sum + item, 0);
}

module.exports = {
    calculateAmount,
    calculateCartTotal
};