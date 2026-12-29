/**
 * Contact details shared by the two services pages: the site WhatsApp
 * number and the same Web3Forms inbox the homepage contact form uses.
 * Kept out of the client components so server pages can call it too.
 */

const WHATSAPP_NUMBER = '2348103031020';

/** WhatsApp chat link (never the catalogue) with a prefilled message. */
export function whatsappUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/** Same public form key as components/landingPages/Contact.tsx. */
export const WEB3FORMS_ACCESS_KEY = 'c29917fd-1140-4608-84ba-316b31b4404e';
