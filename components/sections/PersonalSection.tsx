import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";

/**
 * "A little more personal": a short, human beat between the work and the
 * contact. In the same 1200px container as Selected work, on plain white: a small
 * label row, then the statement and a link to About on the left and one
 * editorial photograph on the right. The statement uses the intro's pairing
 * (serif, second line in pink italics) so the two read as one voice.
 */
export default function PersonalSection() {
  return (
    <section
      aria-labelledby="personal-title"
      className="relative bg-white px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-baseline justify-between gap-6 text-[11px] uppercase tracking-[0.16em] text-muted">
          <p>03 / A little more personal</p>
          <p>Creative practice</p>
        </div>

        <div className="mt-8 grid items-center gap-8 md:mt-10 md:grid-cols-2 md:gap-12">
          <div>
            <h2
              id="personal-title"
              className="font-serif text-[clamp(2.75rem,10vw,3.5rem)] font-normal leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,5vw,4.75rem)]"
            >
              <span className="block">I make things.</span>
              <span className="block italic text-[#DB2777]">
                Even when nobody asks.
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-snug text-foreground/70">
              Designer by profession. Curious about pretty much everything.
            </p>
            {/* Quiet and confident: the words, a hairline that draws in
                pink, and an arrow in a circle that fills on hover. */}
            <Link
              href="/about"
              className="group mt-7 inline-flex min-h-11 items-center gap-4 text-base font-medium tracking-tight"
            >
              <span className="relative pb-1">
                A little about me
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-foreground/20" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#DB2777] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 transition-[background-color,border-color,color,transform] duration-300 group-hover:translate-x-1 group-hover:border-[#DB2777] group-hover:bg-[#DB2777] group-hover:text-white motion-reduce:transition-none">
                <Arrow className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          {/* Real photo: at home on the sofa in morning sun, looking at the
              camera. Square, so it reads as a close, personal portrait. */}
          <Link
            href="/about"
            aria-label="A little about me"
            className="group relative block aspect-square overflow-hidden rounded-lg bg-foreground/[0.04]"
          >
            <Image
              src="/images/home/personal-sofa.webp"
              alt="Parastoo Sadeghi on her sofa in the morning sun, smiling at the camera and holding a soft toy bunny"
              fill
              unoptimized={process.env.NODE_ENV !== "production"}
              sizes="(max-width: 768px) 92vw, 560px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            {/* A slowly turning badge: an open invitation to click. */}
            <span
              aria-hidden
              className="absolute bottom-4 right-4 flex h-24 w-24 items-center justify-center rounded-full bg-white/90 text-foreground shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 md:h-28 md:w-28"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
                <defs>
                  <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text className="fill-current text-[10px] font-medium uppercase">
                  <textPath href="#badge-circle" textLength="228" lengthAdjust="spacing">A little about me · say hi ·</textPath>
                </text>
              </svg>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DB2777] text-white transition-transform duration-300 group-hover:rotate-45">
                <Arrow className="h-3.5 w-3.5" />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
