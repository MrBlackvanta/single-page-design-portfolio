import { About, Hero, MyWork } from "@/views/home";

export default function Home() {
  return (
    <main className="grow">
      <Hero />
      <About />
      <MyWork />
    </main>
  );
}
