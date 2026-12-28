import { WHATSAPP } from "@/lib/content";

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25a05a] px-5 py-3 text-sm text-white transition-opacity hover:opacity-85"
    >
      WhatsApp
    </a>
  );
}
