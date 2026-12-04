export const BUSINESS = {
  brandName: 'ISHE',
  tagline: 'A Legacy in Every Sip',
  origin: 'Chikmagalur, Karnataka, India',
  phoneRaw: '8095173269',
  countryCode: '+91',
  phoneDisplay: '+91 8095173269',
  whatsappDigits: '918095173269',
  telHref: 'tel:+918095173269',
  generalWhatsappMessage:
    'Hello ISHE! I am interested in your premium coffee products and honey. Please share the product details, prices and ordering information.',
  gstin: '29BXNPG1169D1ZE',
  fssai: '21226052000991',
  instagramHandle: 'ishe_legacy',
  // Leave blank or set your verified Instagram URL when ready (e.g. 'https://www.instagram.com/ishe_legacy/')
  instagramUrl: '',
};

export function getWhatsAppUrl(message = BUSINESS.generalWhatsappMessage) {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppUrl(productName) {
  const message = `Hello ISHE! I am interested in your ${productName}. Please share the product details, prices and ordering information.`;
  return getWhatsAppUrl(message);
}
