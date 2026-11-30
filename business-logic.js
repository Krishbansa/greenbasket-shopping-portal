function calculateAmount(price, quantity) {
  if (quantity <= 0) {
    throw new Error("Invalid quantity");
  }

  return price * quantity;
}

function calculateCartTotal(amounts) {
  return amounts.reduce((sum, value) => sum + value, 0);
}

module.exports = {
  calculateAmount,
  calculateCartTotal
};