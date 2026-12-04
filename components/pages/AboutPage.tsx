"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactSection from "@/components/sections/ContactSection";
import { StarField } from "@/components/animations/AboutDelights";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * About page, in the home page's system so the site reads as one piece:
 * the 1200px column, the same section label row and hairline rule as
 * "Selected work", the same two-line serif heading with a pink italic
 * second line as "A little more personal", and every photo in the same
 * rounded frame. Sections alternate text and picture sides.
 *
 * Motion is quiet: each block fades up once, photos drift gently against
 * the scroll (parallax), and the slideshows dissolve. All of it is off with
 * reduced motion.
 */

const unoptimized = process.env.NODE_ENV !== "production";

export default function AboutPage() {
  const pageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    // One-time fade-up for each [data-reveal] block.
    const blocks = gsap.utils.toArray<HTMLElement>("[data-reveal]", page);
    const ctx = gsap.context(() => {
      gsap.set(blocks, { y: 32, autoAlpha: 0 });
      // Parallax: the picture layer is taller than its frame and drifts a
      // little against the scroll, so no edge ever shows.
      gsap.utils.toArray<HTMLElement>("[data-parallax]", page).forEach((layer) => {
        gsap.fromTo(
          layer,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: layer.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, page);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          ctx.add(() =>
            gsap.to(entry.target, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out" })
          );
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    blocks.forEach((b) => io.observe(b));
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={pageRef} className="bg-white text-foreground">
      <Section first>
        <div data-reveal>
          <Heading eyebrow="A little about me" as="h1" line="My brain has a visual setting." accent="It’s always on." />
          <Body className="mt-8">
            Hi, I’m Parastoo, a product designer in Vancouver, making things that
            work, look beautiful and feel human.
          </Body>
          <Body>
            I think in pictures. Even sounds and feelings turn into images in my
            head. It’s a pretty interesting place in there.
          </Body>
        </div>
        <div data-reveal>
          <Slideshow
            tilt={2}
            label="Photos of Parastoo under a clear umbrella at night"
            priority
            slides={[
              { src: "/images/about/umbrella-looking-back.webp", alt: "Parastoo under a clear umbrella on a rainy street at night, looking back at the camera" },
              { src: "/images/about/umbrella-profile.webp", alt: "Parastoo in profile under a clear umbrella, street lights glowing behind her" },
            ]}
          />
        </div>
      </Section>

      <Section bg="bg-[#FBEAEF]" flip>
        <div data-reveal>
          <Heading eyebrow="01 / How it started" line="I’ve always been" accent="a bit of a fixer." />
          <Body className="mt-8">
            As a kid, I was always fixing things around the house, curious how
            they worked and just as in love with art.
          </Body>
          <Body>
            Then came cinema, and a love for storytelling and making people{" "}
            <em>feel</em> something. After university came content creation, and
            from there, design.
          </Body>
          <Body>
            Turns out,{" "}
            <strong className="font-medium text-foreground">
              design was where everything I loved finally met.
            </strong>
          </Body>
        </div>
        <div data-reveal>
          <Frame tilt={-2} aspect="aspect-[4/3]" caption="Me, very early on. Already building things.">
            <Image
              src="/images/about/baby-building-blocks.webp"
              alt="Parastoo as a toddler, carefully stacking a tower of building blocks on a Persian rug, a bougainvillea beside her"
              fill
              unoptimized={unoptimized}
              sizes="(max-width: 768px) 92vw, 560px"
              className="object-cover"
            />
          </Frame>
        </div>
      </Section>

      <Section bg="bg-[#EFEAF7]" even>
        <div data-reveal>
          <Heading eyebrow="02 / How I think" line="I see it before" accent="I can explain it." />
          <Body className="mt-8">Ideas take shape in my head long before the words do.</Body>
          <Body>
            I care about the details, sometimes too much, and the unexpected
            solution is always the fun one.
          </Body>
          <Body>
            Good design isn’t only beautiful.{" "}
            <strong className="font-medium text-foreground">
              It makes sense, and it makes you feel something.
            </strong>
          </Body>
        </div>
        <ol data-reveal className="self-center">
          {[
            ["See the bigger picture.", "Ideas, connections and possibilities, all at once."],
            ["Obsess over the little things.", "The details are what make an experience feel right."],
            ["Never stop experimenting.", "There’s always something new worth learning."],
          ].map(([title, line], i) => (
            <li
              key={title}
              className="group grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-t border-foreground/15 py-6 transition-colors duration-300 last:border-b hover:bg-[#FDF2F8]/60 md:grid-cols-[4.5rem_1fr]"
            >
              <span className="font-serif text-4xl italic leading-none text-[#DB2777] transition-transform duration-300 group-hover:-rotate-6 md:text-5xl">
                {i + 1}
              </span>
              <div className="transition-transform duration-300 group-hover:translate-x-1">
                <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] md:text-[2rem]">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-muted md:text-base">{line}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="bg-[#F1E9DF]" flip>
        <div data-reveal>
          <Heading eyebrow="03 / When things get messy" line="Chaos?" accent="Surprisingly, I’m pretty good at it." />
          <Body className="mt-8">
            Give me a tricky problem or a deadline that’s getting uncomfortably
            close, and something clicks. I focus, connect the dots and get it done.
          </Body>
          <Body>
            On an ordinary Tuesday, a tiny visual detail can take all afternoon.
            When it really matters, I lock in.
          </Body>
        </div>
        <div data-reveal>
          <Frame tilt={2} caption="Me, handling a deadline.">
            <LoopClip
              src="/Video/about/incendio.webm"
              poster="/Video/about/incendio-poster.webp"
              still="/images/about/incendio.webp"
              label="Parastoo in a wizard robe casts Incendio with a wand, the lanterns in the blue forest light up, and she turns to the camera laughing"
            />
          </Frame>
        </div>
      </Section>

      <Section bg="bg-[#E6EEE6]">
        <div data-reveal>
          <Heading eyebrow="04 / Beyond the pixels" line="I collect" accent="creative obsessions." />
          <Body className="mt-8">
            I write music, I paint, and I read way too many books. The library is
            my happy place.
          </Body>
          <Body>
            I’m outgoing and an introvert at the same time: I love a room full of
            people, and then a long hike to somewhere nobody else goes.
            Everything looks better from another angle.
          </Body>
          <Body>
            Not everything I make needs a purpose.{" "}
            <strong className="font-medium text-foreground">
              Sometimes curiosity is reason enough.
            </strong>
          </Body>
          <ul className="mt-6 flex flex-wrap gap-2">
            {["Music", "Painting", "Books", "Hiking", "Creative coding", "Animals"].map((tag) => (
              <li key={tag} className="rounded-full border border-foreground/15 px-4 py-2 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <Slideshow
            tilt={-2}
            label="Photos from Parastoo's life outside work"
            slides={[
              { src: "/images/about/door-reflection.webp", alt: "Parastoo’s reflection in the window of an old wooden door, taking a photo of herself, a painted mural behind her", caption: "Portrait of the artist as a door." },
              { src: "/images/about/lake-louise.webp", alt: "Parastoo sitting on a boulder at turquoise Lake Louise, mountains and a glacier ahead", caption: "Where I steal my colour palettes." },
              { src: "/images/about/night-city.webp", alt: "Parastoo leaning on a stone railing downtown at night, laughing at the camera, city towers lit up behind her", caption: "Night mode: on.", position: "50% 78%" },
              { src: "/images/about/library.webp", alt: "Parastoo in a sunlit library, reaching for a book on a high shelf", caption: "One more book. It’s never one.", position: "50% 40%" },
            ]}
          />
        </div>
      </Section>

      <Section bg="bg-[#061526]" dark flip>
        <div data-reveal>
          <Heading eyebrow="05 / Listen" line="Some ideas become designs." accent="Some become songs." />
          <Body className="mt-8">
            I make music as PARAX, mostly late at night. Bluebell is out now. The
            rest of the time, trip hop, techno and metal are on repeat.
          </Body>
          {/* Spotify's own player, lazy-loaded so it costs nothing until the
              section is near. */}
          <iframe
            title="Bluebell by PARAX (Parastoo) on Spotify"
            src="https://open.spotify.com/embed/track/6P3SJQjN80ByD01PjDM7Ne?utm_source=generator"
            width="100%"
            height="152"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="mt-6 block max-w-[34rem] rounded-xl border-0"
          />
          <a
            href="https://open.spotify.com/artist/5VzWUWgP48Me9pmBY8Rwju"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-white"
          >
            <span className="border-b border-white/30 pb-0.5 transition-colors duration-300 group-hover:border-[#8EC9FF] group-focus-visible:border-[#8EC9FF]">
              PARAX on Spotify
            </span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <div data-reveal>
          <Frame tilt={2}>
            <Image
              src="/images/about/bluebell-out-now.webp"
              alt="Parastoo under a blue galaxy projection, with an Out now card for her song Bluebell by PARAX"
              fill
              unoptimized={unoptimized}
              sizes="(max-width: 768px) 92vw, 560px"
              className="object-cover"
            />
          </Frame>
        </div>
      </Section>

      <Section bg="bg-[#E6EEF8]">
        <div data-reveal>
          <Heading eyebrow="06 / What’s next" line="Still curious." accent="Still building." />
          <Body className="mt-8">
            These days I design and build.{" "}
            <Link
              href="/work/audio-twin"
              className="text-foreground underline decoration-[#DB2777]/50 underline-offset-4 transition-colors hover:decoration-[#DB2777]"
            >
              Audio Twin Finder
            </Link>{" "}
            went from idea to live app in 24 hours.
          </Body>
          <Body>
            I’m especially drawn to games, where design, storytelling and
            interaction meet.
          </Body>
          <Body>
            Always up for exciting projects, interesting people and ideas worth
            bringing to life.
          </Body>
          <ul className="mt-8 border-t border-foreground/15">
            {["Product design", "Creative development", "Game experiences"].map((item, i) => (
              <li key={item} className="flex items-baseline gap-4 border-b border-foreground/15 py-4">
                <span className="text-xs tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <Frame tilt={-2} aspect="aspect-[3/2]" caption="Web Summit Vancouver 2026, where I was on the backstage team.">
            <Image
              src="/images/about/web-summit.webp"
              alt="Parastoo sitting cross-legged on a giant laptop keyboard at the Dell Dream Desk, Web Summit Vancouver 2026"
              fill
              unoptimized={unoptimized}
              sizes="(max-width: 768px) 92vw, 560px"
              className="object-cover"
            />
          </Frame>
        </div>
      </Section>

      <ContactSection lead="Have something in mind?" />
    </main>
  );
}

const Dark = createContext(false);

/**
 * One section as a soft coloured block, like a page in a sketchbook: the
 * words on one side (wider) and a tilted print on the other. Each block's
 * tint comes from its photo. The hero stays on plain white.
 */
function Section({
  first = false,
  bg,
  dark = false,
  flip = false,
  even = false,
  children,
}: {
  first?: boolean;
  /** Two equal columns (for sections without a picture). */
  even?: boolean;
  /** Tailwind background class for the block. */
  bg?: string;
  dark?: boolean;
  /** Picture on the left. */
  flip?: boolean;
  children: ReactNode;
}) {
  const cols = even
    ? "md:grid-cols-2"
    : flip
    ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:[&>*:first-child]:order-2"
    : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]";
  if (first) {
    return (
      <section className="px-6 pb-16 pt-32 md:px-10 md:pb-20 md:pt-40">
        <div className={`mx-auto grid max-w-[1200px] items-center gap-10 md:gap-14 ${cols}`}>
          {children}
        </div>
      </section>
    );
  }
  return (
    <Dark.Provider value={dark}>
      <section className="px-6 py-3 md:px-10 md:py-4">
        <div
          className={`relative isolate mx-auto grid max-w-[1200px] items-center gap-10 overflow-hidden rounded-2xl p-6 sm:p-10 md:gap-14 md:p-14 ${cols} ${bg ?? ""} ${
            dark ? "text-white" : ""
          }`}
        >
          {children}
          {dark && (
            <div className="absolute inset-0 -z-10">
              <StarField />
            </div>
          )}
        </div>
      </section>
    </Dark.Provider>
  );
}

/**
 * Serif heading with the second line in italics (pink, or sky blue on the
 * night block), under a small pink label ("01 / How it started").
 */
function Heading({
  eyebrow,
  line,
  accent,
  as: Tag = "h2",
}: {
  eyebrow: string;
  line: string;
  accent: string;
  as?: "h1" | "h2";
}) {
  const dark = useContext(Dark);
  const tint = dark ? "text-[#8EC9FF]" : "text-[#DB2777]";
  return (
    <>
      <p className={`mb-5 text-[11px] font-medium uppercase tracking-[0.16em] ${tint}`}>{eyebrow}</p>
      <Tag className="font-serif text-[clamp(2.25rem,8vw,3rem)] font-normal leading-[1.04] tracking-[-0.02em] md:text-[clamp(2.5rem,3.8vw,3.75rem)]">
        <span className="block">{line}</span>
        <span className={`block italic ${tint}`}>{accent}</span>
      </Tag>
    </>
  );
}

function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  const dark = useContext(Dark);
  return (
    <p
      className={`mb-4 max-w-[34rem] text-base leading-relaxed md:text-[1.0625rem] ${
        dark ? "text-white/70" : "text-foreground/70"
      } ${className}`}
    >
      {children}
    </p>
  );
}

/**
 * A tilted print: the picture in a white border with a soft shadow, as in
 * the old Chaos panel. The picture drifts a little with the scroll inside
 * its border (parallax).
 */
function Frame({
  children,
  aspect = "aspect-[4/5]",
  caption,
  tilt = 0,
}: {
  children: ReactNode;
  aspect?: string;
  caption?: ReactNode;
  /** Degrees; small values only. */
  tilt?: number;
}) {
  const dark = useContext(Dark);
  return (
    <figure
      className={`mx-auto w-full ${aspect === "aspect-[4/5]" ? "max-w-[22rem] md:max-w-[24rem]" : "max-w-[26rem] md:max-w-none"}`}
    >
      <Print tilt={tilt} aspect={aspect}>
        {children}
      </Print>
      {caption && (
        <figcaption className={`mt-4 text-center text-sm ${dark ? "text-white/60" : "text-muted"}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Print({ children, aspect, tilt }: { children: ReactNode; aspect: string; tilt: number }) {
  return (
    <div
      style={{ transform: `rotate(${tilt}deg)` }}
      className="rounded-xl bg-white p-2 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.35)]"
    >
      <div className={`relative overflow-hidden rounded-lg bg-foreground/[0.06] ${aspect}`}>
        <div data-parallax className="absolute inset-x-0 -top-[6%] h-[112%]">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Photo slideshow in the same frame: photos dissolve into each other every
 * 5s, pausing on hover and focus. With reduced motion it stays on the first
 * photo unless you pick another.
 */
function Slideshow({
  slides,
  label,
  priority = false,
  tilt = 0,
}: {
  slides: { src: string; alt: string; caption?: string; position?: string }[];
  label: string;
  priority?: boolean;
  tilt?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || paused || slides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, [reduced, paused, slides.length]);

  const caption = slides[index].caption;

  return (
    <div
      className="mx-auto w-full max-w-[22rem] md:max-w-[24rem]"
      role="group"
      aria-roledescription="slideshow"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Print tilt={tilt} aspect="aspect-[4/5]">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={priority && i === 0}
            unoptimized={unoptimized}
            sizes="(max-width: 768px) 92vw, 480px"
            aria-hidden={i !== index}
            style={slide.position ? { objectPosition: slide.position } : undefined}
            className={`object-cover transition-opacity duration-[1200ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </Print>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p key={index} className="min-h-5 animate-[fadeIn_1.2s_ease-in-out] text-sm text-muted" aria-live="polite">
          {caption ?? ""}
        </p>
        <div className="flex">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === index}
              className="group inline-flex h-8 w-8 items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-[#DB2777]" : "w-1.5 bg-foreground/25 group-hover:bg-foreground/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * A short silent clip on loop. It loads nothing until it is near the
 * screen, plays only while visible, and is the still photo with reduced
 * motion.
 */
function LoopClip({
  src,
  poster,
  still,
  label,
}: {
  src: string;
  poster: string;
  still: string;
  label: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = "auto";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);
  if (reduced) {
    return (
      <Image
        src={still}
        alt={label}
        fill
        unoptimized={unoptimized}
        sizes="(max-width: 768px) 80vw, 480px"
        className="object-cover object-[40%_30%]"
      />
    );
  }
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover object-[40%_30%]"
    />
  );
}
