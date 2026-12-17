export const business = {
  name: 'The Grocery Room',
  whatsappNumber: '2349035599430',
  serviceAreaLabel: 'Akure & select South West locations',
};

export function whatsappLink(message) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
