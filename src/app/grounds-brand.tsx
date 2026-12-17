import localFont from "next/font/local";
import Image from "next/image";

// Production accepts 16-character content hashes for Next font names.
const nunito = localFont({ src: "./catalog/fade5791d7a66f22.woff2", weight: "200 1000", variable: "--catalog-body" });
const caveat = localFont({ src: "./catalog/1c1cfd990e0a8458.woff2", weight: "700", variable: "--catalog-chalk" });

export const groundsFonts = nunito.variable + " " + caveat.variable;

export function GroundsStar() {
  return (
    <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path
        fill="#ffda50"
        strokeWidth="2.7"
        d="m22 3 6 0 5 13 14 2 2 5-11 10 2 13-5 2-10-7-12 6-4-3 3-13-10-10 2-5 14-1Z"
      />
      <path d="m12 31 4-2 2 9 8-4 8 6-3-11 13-9 3 2-11 10 2 13-12-7-14 6Z" fill="#ffad38" stroke="none" />
      <path strokeWidth="3.3" d="M20 22v3m10-3v3" />
      <path d="M23 28q2 3 5 0" strokeWidth="2.4" />
      <path d="M39 10l4-6m1 9 6-3" strokeWidth="2.6" />
    </svg>
  );
}

export function ChalkboardArt({ className }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/lesson-assets/chalkboard.896320c7c4e30275.webp"
      width={2172}
      height={724}
      alt=""
      loading="eager"
      unoptimized
    />
  );
}
