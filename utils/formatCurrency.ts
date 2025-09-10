/**
 * Formats a number into a string with the Nigerian Naira currency symbol.
 * e.g., formatCurrency(15000) => "₦15,000.00"
 * @param amount The number to format.
 * @returns A string representing the amount in NGN.
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
