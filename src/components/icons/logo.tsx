import { SITE_NAME } from "@/data";
import type { SVGProps } from "react";

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      height="64"
      viewBox="0 0 64 64"
      role="img"
      aria-label={SITE_NAME}
      {...props}
    >
      <path fill="currentColor" d="M0 0h64v64H0z" />
      <circle
        cx="32"
        cy="32"
        r="14"
        fill="none"
        stroke="#FFF7F0"
        strokeWidth="4"
      />
    </svg>
  );
}
