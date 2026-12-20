import { business } from "@/config/business";
import { waLink } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <a
      href={waLink(business.whatsappOrderMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-[5.25rem] right-5 z-40 hidden size-14 place-items-center sm:grid rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,.6)] transition-transform hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
