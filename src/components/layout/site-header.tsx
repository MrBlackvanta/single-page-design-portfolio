import BrandBar from "./brand-bar";

export default function SiteHeader() {
  return (
    <header className="v-container flex items-center justify-between pt-4 md:pt-8.5">
      <BrandBar />
    </header>
  );
}
