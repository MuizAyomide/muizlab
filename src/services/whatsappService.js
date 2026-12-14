
const WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_NUMBER;

export function openWhatsApp(message = "") {
  if (!WHATSAPP_NUMBER) {
    throw new Error("WhatsApp number is not configured.");
  }

  const number = WHATSAPP_NUMBER.replace(/\D/g, "");

  const url = `https://wa.me/${number}?text=${encodeURIComponent(
    message
  )}`;

  window.open(url, "_blank", "noopener,noreferrer");
}
