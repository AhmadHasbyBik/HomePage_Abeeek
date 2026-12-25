import { links } from './site'

// Opens a WhatsApp chat with the message already typed
export const waLink = message => {
  const text = encodeURIComponent(message)
  return links.whatsapp
    ? `https://wa.me/${links.whatsapp}?text=${text}`
    : `https://wa.me/?text=${text}`
}
