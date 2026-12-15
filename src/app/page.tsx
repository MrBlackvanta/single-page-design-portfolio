import { About, BookACall, Hero, MyWork } from "@/views/home";

export default function Home() {
  return (
    <main className="grow">
      <Hero />
      <About />
      <MyWork />
      <BookACall />
    </main>
  );
}
