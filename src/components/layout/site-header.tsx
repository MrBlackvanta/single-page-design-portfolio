import { Logo } from "@/components/icons";
import { BOOKING_ID } from "@/data";

export default function SiteHeader() {
  return (
    <header className="v-container flex items-center justify-between pt-4 md:pt-8.5">
      <Logo className="size-12 md:size-16" />
      <a href={`#${BOOKING_ID}`} className="v-btn v-btn-ink">
        Free Consultation
      </a>
    </header>
  );
}
