/**
 * Formats a date to local string format
 */
export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  } catch (error) {
    return dateString;
  }
};

/**
 * Formats a currency value based on currency code
 */
export const formatCurrency = (value: number, currency: string): string => {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
    }).format(value);
  } catch (error) {
    return `${value} ${currency}`;
  }
};

/**
 * Returns a color class based on status
 */
export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'paused':
      return 'bg-amber-100 text-amber-800';
    case 'canceled':
      return 'bg-red-100 text-red-800';
    case 'not enrolled':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-blue-100 text-blue-800';
  }
};

/**
 * Masks a credit card number
 */
export const maskCreditCard = (cardNumber: string): string => {
  if (!cardNumber) return '';
  const last4 = cardNumber.slice(-4);
  return `•••• •••• •••• ${last4}`;
};

/**
 * Masks an SSN
 */
export const maskSSN = (ssn: string | null): string => {
  if (!ssn) return 'Not provided';
  const last4 = ssn.slice(-4);
  return `***-**-${last4}`;
};

/**
 * Truncates text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};