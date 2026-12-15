import portrait2x from "@/assets/image-amir-2x.webp";
import portrait from "@/assets/image-amir.webp";
import { BOOKING_ID } from "@/data";

export default function About() {
  return (
    <section
      aria-labelledby="about-title"
      className="v-container mt-25 grid justify-items-center text-center md:mt-30 md:grid-cols-[17.5625rem_minmax(0,1fr)] md:items-center md:justify-items-start md:gap-x-17.25 md:text-left lg:mt-34 lg:grid-cols-[minmax(0,27.8125rem)_minmax(0,33.75rem)] lg:justify-between lg:gap-x-8"
    >
      <img
        src={portrait.src}
        srcSet={`${portrait.src} ${portrait.width}w, ${portrait2x.src} ${portrait2x.width}w`}
        sizes="(min-width: 64rem) 445px, (min-width: 48rem) 364px, 300px"
        width={portrait.width}
        height={portrait.height}
        alt="Amir smiling with his arms crossed, framed by a teal circle and geometric shapes"
        loading="lazy"
        decoding="async"
        className="w-75 md:-ml-20.75 md:w-91 md:max-w-none lg:ml-0 lg:w-111.25"
      />
      <div className="mt-10 flex flex-col items-center md:mt-0 md:items-start">
        <h2
          id="about-title"
          className="text-heading-sm text-ink md:text-heading-md lg:text-heading"
        >
          I’m Amir, and I’d love to work on your next project
        </h2>
        <p className="mt-6 text-body-sm md:text-body lg:mt-8.5">
          I love working with others to create beautiful design solutions. I’ve
          designed everything from brand illustrations to complete mobile apps.
          I’m also handy with a camera!
        </p>
        <a href={`#${BOOKING_ID}`} className="mt-6 v-btn v-btn-coral lg:mt-8">
          Free Consultation
        </a>
      </div>
    </section>
  );
}
