/** The studio's WhatsApp number (the studio has no email address yet). */
export const WHATSAPP_DISPLAY = '+91 93731 71981';

/** Opens a WhatsApp chat with the studio, with `text` already typed in. */
export const whatsappLink = (text = 'Hello NST Studio') =>
  `https://api.whatsapp.com/send?phone=919373171981&text=${encodeURIComponent(text)}`;
