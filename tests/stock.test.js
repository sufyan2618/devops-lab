const { calculateStock } = require('../src/stock');

describe('stock calculation', () => {
  test('valid case: returns quantity minus sold', () => {
    expect(calculateStock(50, 20)).toBe(30);
  });

  test('invalid case: throws when sold is more than quantity', () => {
    expect(() => calculateStock(10, 15)).toThrow('sold cannot be greater than quantity');
  });
});
