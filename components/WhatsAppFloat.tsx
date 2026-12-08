import { whatsappLink } from "@/lib/site";
import { WhatsApp } from "./icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TAGCO on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsApp className="size-7" />
    </a>
  );
}
