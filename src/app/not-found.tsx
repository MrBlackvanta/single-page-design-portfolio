import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "There’s nothing at this address. Head back to the home page to see my work and book a free consultation.";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="v-container flex grow flex-col items-center justify-center py-16 text-center md:py-24">
      <h1 className="text-display-sm text-balance text-ink md:text-display-md lg:text-display">
        Page not found
      </h1>
      <p className="mt-4 max-w-71.25 text-body-sm text-pretty md:mt-6 md:max-w-143.25 md:text-body">
        {description}
      </p>
      <Link href="/" className="mt-8 v-btn v-btn-ink md:mt-10">
        Back to home
      </Link>
    </main>
  );
}
