exports.calculateTax = (totalPrice, taxRate) => {
    if (totalPrice < 0 || taxRate < 0) {
        throw new Error('Total price and tax rate must be non-negative values.');
    }
    const tax = (totalPrice * taxRate) / 100;
    return tax;
}