export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function generateWhatsAppLink(productName: string, price: number): string {
  const phone = '919999999999'; // Replace with your WhatsApp number
  const message = encodeURIComponent(
    `Hi! I'm interested in ordering:\n\n*${productName}*\nPrice: ${formatPrice(price)}\n\nPlease share the details for placing the order.`
  );
  return `https://wa.me/${phone}?text=${message}`;
}

export function generateCartWhatsAppLink(
  items: { name: string; price: number; quantity: number }[],
  total: number
): string {
  const phone = '919999999999';
  const itemsList = items
    .map((item) => `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`)
    .join('\n');
  const message = encodeURIComponent(
    `Hi! I'd like to place an order:\n\n${itemsList}\n\n*Total: ${formatPrice(total)}*\n\nPlease confirm availability and share payment details.`
  );
  return `https://wa.me/${phone}?text=${message}`;
}

export function getStarRating(rating: number): string[] {
  const stars: string[] = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars.push('full');
    else if (i - rating < 1) stars.push('half');
    else stars.push('empty');
  }
  return stars;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
