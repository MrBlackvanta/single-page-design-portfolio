import { BOOKING_ID, CONTACT_EMAIL } from "@/data";

export default function BookACall() {
  return (
    <section
      id={BOOKING_ID}
      aria-labelledby="booking-title"
      className="v-container mt-25 md:mt-30 lg:mt-22"
    >
      <div className="grid justify-items-center rounded-panel bg-ink px-6 pt-12.25 pb-12 text-center text-cream md:px-18.75 md:pt-14 md:pb-16 lg:min-h-80 lg:grid-cols-[minmax(0,33.75rem)_auto] lg:items-center lg:justify-between lg:justify-items-start lg:py-10 lg:pr-23.75 lg:pl-16.25 lg:text-left">
        <div>
          <h2
            id="booking-title"
            className="text-heading-sm md:text-heading-md lg:text-heading"
          >
            Book a call with me
          </h2>
          <p className="mt-6 text-body-sm md:mt-6.5 md:text-body lg:mt-6.25">
            I’d love to have a chat to see how I can help you. The best first
            step is for us to discuss your project during a free consultation.
            Then we can move forward from there.
          </p>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-6 v-btn v-btn-coral focus-visible:outline-cream md:mt-6.5 lg:mt-0"
        >
          Free Consultation<span className="sr-only"> by email</span>
        </a>
      </div>
    </section>
  );
}
