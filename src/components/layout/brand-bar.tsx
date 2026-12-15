import { Logo } from "@/components/icons";
import { BOOKING_ID } from "@/data";

export default function BrandBar() {
  return (
    <>
      <Logo className="size-12 md:size-16" />
      <a href={`/#${BOOKING_ID}`} className="v-btn v-btn-ink">
        Free Consultation
      </a>
    </>
  );
}
