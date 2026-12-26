export const SITE_URL = 'https://ssnipples.in';
export const SITE_NAME = 'Sunrise Industries';
export const PHONE = '+91 62641 31446';
export const PHONE_HREF = 'tel:+916264131446';
export const PHONE_2 = '+91 97830 43132';
export const PHONE_2_HREF = 'tel:+919783043132';
export const SALES_EMAIL = 'sales@sunrise.industries';
export const whatsappLink = (text) => `https://wa.me/916264131446?text=${encodeURIComponent(text)}`;
export const absoluteUrl = (path) => SITE_URL + (path === '/' ? '/' : path);
