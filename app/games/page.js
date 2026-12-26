import Image from "next/image";
import ContactSection from "@/components/sections/ContactSection";
import LaunchSignup from "@/components/sections/LaunchSignup";
import { games } from "@/lib/games";

export const metadata = {
  title: "Games",
  description:
    "Small, cozy web games designed and built by Parastoo Sadeghi. Play them free on your phone or computer: Knock It Off and KLOX.",
  alternates: { canonical: "/games" },
  openGraph: {
    title: "Games · Parastoo Sadeghi",
    url: "/games",
    images: [
      {
        url: "/images/games/knock-it-off-v2.jpg",
        width: 1200,
        height: 900,
        alt: "Knock It Off poster: an orange cat on a counter nudging a mug off the edge",
      },
    ],
  },
};

const unoptimized = process.env.NODE_ENV !== "production";

/**
 * The games index, in the work page's language: the 1200px column, a serif
 * title, and each game as a poster card. Cards open the game itself.
 */
export default function GamesPage() {
  return (
    <div className="bg-white text-foreground">
      <div className="px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-baseline justify-between gap-6 border-b border-foreground/15 pb-5">
            <h1 className="font-serif text-5xl font-normal tracking-[-0.02em] md:text-7xl">
              Games<span className="text-[#DB2777]">.</span>
            </h1>
            <p className="text-xs tabular-nums text-muted">Free · No download</p>
          </div>

          <p className="mt-6 max-w-[560px] text-base leading-relaxed text-muted md:text-lg">
            Small, cozy games I design and build on the side. They play in your browser, on a phone
            or a computer.
          </p>

          <section aria-label="Play now" className="mt-12 md:mt-16">
            <h2 className="mb-6 text-[11px] font-medium uppercase tracking-[0.16em] text-[#DB2777]">
              Play now <span className="text-muted">({String(games.length).padStart(2, "0")})</span>
            </h2>
            <ul className="grid gap-x-3 gap-y-12 md:grid-cols-2">
              {games.map((g, i) => (
                <li key={g.slug}>
                  <a href={g.href} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-foreground/[0.04]">
                      <Image
                        src={g.poster}
                        alt={`${g.name}: ${g.tagline}`}
                        fill
                        priority={i < 2}
                        unoptimized={unoptimized}
                        sizes="(max-width: 768px) 92vw, 600px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors duration-300 group-hover:bg-[#DB2777] group-hover:text-white">
                        Play now
                      </span>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-base font-medium tracking-tight md:text-lg">
                          {g.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted">
                          {g.category} · {g.year}
                        </p>
                        <p className="mt-2 max-w-[460px] text-sm leading-relaxed text-muted">
                          {g.tagline}
                        </p>
                      </div>
                      <span
                        aria-hidden
                        className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-[background-color,border-color,color] duration-300 group-hover:border-[#DB2777] group-hover:bg-[#DB2777] group-hover:text-white"
                      >
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M7 17 17 7M8 7h9v9" />
                        </svg>
                      </span>
                    </div>
                  </a>
                </li>
              ))}
              <li aria-hidden className="hidden md:block">
                <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-foreground/15 text-[11px] uppercase tracking-[0.16em] text-muted">
                  Next game in the oven
                </div>
              </li>
            </ul>
          </section>

          <LaunchSignup />
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
