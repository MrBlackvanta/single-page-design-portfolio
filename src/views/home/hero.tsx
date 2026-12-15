import Services from "./services";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="v-container mt-8 text-center md:mt-16 lg:mt-16.5"
    >
      <h1
        id="hero-title"
        className="text-display-sm text-balance text-ink md:text-display-md lg:text-display"
      >
        Design solutions made easy
      </h1>
      <p className="mx-auto mt-4 max-w-71.25 text-body-sm md:mt-6.75 md:max-w-143.25 md:text-body lg:mt-5.75 lg:max-w-182.5">
        With over ten years of experience in various design disciplines, I’m
        your one-stop shop for your design needs.
      </p>
      <Services />
    </section>
  );
}
