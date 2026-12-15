import BrandBar from "./brand-bar";
import Signature from "./signature";

export default function SiteFooter() {
  return (
    <footer className="relative v-container mt-10 flex items-center justify-between pb-8 md:mt-14 md:pb-14 lg:pb-16">
      <BrandBar />
      <Signature />
    </footer>
  );
}
