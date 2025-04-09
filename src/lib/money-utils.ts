export function formatMoney(
    value: number | string,
    locale: string = 'es-MX',
    currency: string = 'MXN'
  ): string {
    let numericValue = typeof value === 'string' ? parseFloat(value) : value;
  
    if (isNaN(numericValue)) {
      throw new Error('Invalid number');
    }
  
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericValue);
  }
  