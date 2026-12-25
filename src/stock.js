// Stock calculation kept separate from express so it is easy to test.
function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function calculateStock(quantity, sold) {
  if (!isNonNegativeInt(quantity) || !isNonNegativeInt(sold)) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new Error('sold cannot be greater than quantity');
  }
  return quantity - sold;
}

module.exports = { calculateStock, isNonNegativeInt };
