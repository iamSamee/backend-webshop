exports.formatPrice = (price) => {
    const formatter = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  
    // Format the price and remove the currency symbol for the desired format
    return formatter.format(price).replace('€', '').trim() + '€';
  }