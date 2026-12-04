"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactSection from "@/components/sections/ContactSection";
import { StarField } from "@/components/animations/AboutDelights";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * About page, from the supplied art direction: a modern editorial layout in
 * the home page's 1200px column (12-column grid), serif headings with a pink
 * italic accent, small pink eyebrows, thin rules between chapters and real
 * photographs (two of them as slow cross-fading sets). Each chapter fades up
 * once as it comes into view.
 */

const PINK = "text-[#DB2777]";
const unoptimized = process.env.NODE_ENV !== "production";

export default function AboutPage() {
  const pageRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  // One-time fade-up for each [data-reveal] block. IntersectionObserver, so
  // nothing can be left hidden by a stale scroll measurement; content is
  // fully visible without JS and with reduced motion.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocks = gsap.utils.toArray<HTMLElement>("[data-reveal]", page);
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(blocks, { y: 32, autoAlpha: 0 });
      // Gentle parallax: each picture drifts a few percent against the
      // scroll inside its frame (the layer is oversized, so no edge shows).
      gsap.utils.toArray<HTMLElement>("[data-parallax]", page).forEach((layer) => {
        gsap.fromTo(
          layer,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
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
      {/* Hero */}
      <Chapter className="pt-20 md:pt-40" first>
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-7">
            <Eyebrow>A little about me</Eyebrow>
            <h1 className="font-serif text-[clamp(2.1rem,8.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] md:text-[clamp(3rem,5vw,4.75rem)]">
              My brain has a visual setting.{" "}
              <em className={`not-italic md:block ${PINK}`}>
                <span className="italic">It’s always on.</span>
              </em>
            </h1>
            <Body className="mt-4 md:mt-8">
              Hi, I’m Parastoo, a product designer in Vancouver, making things that
              work, look beautiful and feel human.
            </Body>
            <Body>
              I think in pictures. Even sounds and feelings turn into images in my
              head. It’s a pretty interesting place in there.
            </Body>
          </div>
          <div data-reveal className="lg:col-span-5">
            <Slideshow
              label="Photos of Parastoo under a clear umbrella at night"
              aspect="aspect-[4/3] md:aspect-[3/4]"
              priority
              slides={[
                { src: "/images/about/umbrella-looking-back.webp", alt: "Parastoo under a clear umbrella on a rainy street at night, looking back at the camera" },
                { src: "/images/about/umbrella-profile.webp", alt: "Parastoo in profile under a clear umbrella, street lights glowing behind her" },
              ]}
            />
          </div>
        </div>
      </Chapter>

      {/* 01 */}
      <Chapter>
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-6">
            <Eyebrow>01 / How it started</Eyebrow>
            <Heading>
              I’ve always been a bit of a <Accent>fixer.</Accent>
            </Heading>
            <Body>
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
          <div data-reveal className="lg:col-span-6">
            <Photo
              src="/images/about/baby-building-blocks.webp"
              alt="Parastoo as a toddler, carefully stacking a tower of building blocks on a Persian rug, a bougainvillea beside her"
              width={1448}
              height={1086}
            />
            <p className="mt-3 text-sm text-muted">
              Me, very early on. Already building things.
            </p>
          </div>
        </div>
      </Chapter>

      {/* 02 */}
      <Chapter>
        <div data-reveal>
          <Eyebrow>02 / How I think</Eyebrow>
          <Heading>
            I see it before I can <Accent>explain it.</Accent>
          </Heading>
        </div>
        <div className="grid gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-5">
            <Body>
              Ideas take shape in my head long before the words do.
            </Body>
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
          <ol data-reveal className="lg:col-span-6 lg:col-start-7">
            {[
              ["See the bigger picture.", "Ideas, connections and possibilities, all at once."],
              ["Obsess over the little things.", "The details are what make an experience feel right."],
              ["Never stop experimenting.", "There’s always something new worth learning."],
            ].map(([title, line], i) => (
              <li
                key={title}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-t border-foreground/10 py-3.5 last:border-b md:grid-cols-[4.5rem_1fr] md:py-6"
              >
                <span className={`font-serif text-3xl italic leading-none transition-transform duration-300 group-hover:-rotate-6 md:text-5xl ${PINK}`}>
                  {i + 1}
                </span>
                <div className="transition-transform duration-300 group-hover:translate-x-1">
                  <h3 className="font-serif text-xl font-normal tracking-[-0.01em] md:text-[1.75rem]">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-muted md:text-base">{line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Chapter>

      {/* 03: a compact warm panel; the words on one side and one
          unhinged, cute photo on the other. */}
      <Chapter tight className="pb-8 md:pb-28">
        <div
          data-reveal
          className="grid items-center gap-5 overflow-hidden rounded-2xl bg-[#F1E9DF] p-5 sm:p-10 md:grid-cols-12 md:gap-12 md:p-14"
        >
          <div className="md:col-span-7">
            <Eyebrow>03 / When things get messy</Eyebrow>
            <h2 className="mb-4 max-w-[16ch] font-serif text-[clamp(1.9rem,7vw,2.5rem)] md:mb-6 font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2.4rem,3.4vw,3.1rem)]">
              Chaos? <Accent>Surprisingly, I’m pretty good at it.</Accent>
            </h2>
            <Body>
              Give me a tricky problem or a deadline that’s getting uncomfortably
              close, and something clicks. I focus, connect the dots and get it
            done.
            </Body>
            <Body className="mb-0">
              On an ordinary Tuesday, a tiny visual detail can take all afternoon.
            When it really matters, I lock in.
            </Body>
          </div>
          <figure className="md:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-[13rem] -rotate-2 sm:max-w-[20rem] overflow-hidden rounded-xl bg-white p-2 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.35)] md:max-w-none">
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <MagicClip
                  src="/Video/about/incendio.webm"
                  poster="/Video/about/incendio-poster.webp"
                  still="/images/about/incendio.webp"
                  label="Parastoo in a wizard robe casts Incendio with a wand, the lanterns in the blue forest light up, and she turns to the camera laughing"
                />
              </div>
            </div>
            <figcaption className="mt-4 text-center text-sm text-muted">
              Me, handling a deadline.
            </figcaption>
          </figure>
        </div>
      </Chapter>

      {/* 04 */}
      <Chapter>
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="order-2 lg:order-1 lg:col-span-5">
            <Slideshow
              label="Photos from Parastoo's life outside work"
              aspect="aspect-[4/3] md:aspect-[4/5]"
              slides={[
                { src: "/images/about/door-reflection.webp", alt: "Parastoo’s reflection in the window of an old wooden door, taking a photo of herself, a painted mural behind her", caption: "Portrait of the artist as a door." },
                { src: "/images/about/lake-louise.webp", alt: "Parastoo sitting on a boulder at turquoise Lake Louise, mountains and a glacier ahead", caption: "Where I steal my colour palettes." },
                { src: "/images/about/night-city.webp", alt: "Parastoo leaning on a stone railing downtown at night, laughing at the camera, city towers lit up behind her", caption: "Night mode: on.", position: "50% 60%" },
                { src: "/images/about/library.webp", alt: "Parastoo in a sunlit library, reaching for a book on a high shelf", caption: "One more book. It’s never one.", position: "50% 40%" },
              ]}
            />
          </div>
          <div data-reveal className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <Eyebrow>04 / Beyond the pixels</Eyebrow>
            <Heading>
              I collect <Accent>creative obsessions.</Accent>
            </Heading>
            <Body>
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
            <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
              {["Music", "Painting", "Books", "Hiking", "Creative coding", "Animals"].map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-foreground/15 px-4 py-2 text-xs"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Chapter>

      {/* Listen: her song, Bluebell, in a panel the deep blue of its cover,
          with her "Out now" photo, Spotify's player and her artist page. */}
      <Chapter tight className="pb-8 md:pb-28">
        <div
          data-reveal
          className="relative isolate grid items-center gap-4 overflow-hidden rounded-2xl bg-[#061526] p-4 text-white md:gap-8 md:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8"
        >
          <div className="absolute inset-0 -z-10">
            <StarField />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:aspect-[4/5] lg:col-span-5">
            <Image
              src="/images/about/bluebell-out-now.webp"
              alt="Parastoo under a blue galaxy projection, with an Out now card for her song Bluebell by PARAX"
              fill
              unoptimized={unoptimized}
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover object-[50%_22%] sm:object-center"
            />
          </div>
          <div className="px-2 pb-4 md:px-4 lg:col-span-7 lg:px-0 lg:pb-0 lg:pr-6">
            <p className={`mb-5 text-[11px] font-medium uppercase tracking-[0.16em] ${PINK}`}>
              Listen
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,7.5vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2.75rem,4vw,3.5rem)]">
              Some ideas become designs.{" "}
              <em className="italic text-[#8EC9FF]">Some become songs.</em>
            </h2>
            <p className="mb-4 mt-3 max-w-[30rem] text-[0.9375rem] leading-[1.6] text-white/70 md:mb-8 md:mt-5 md:text-base md:leading-relaxed">
              I make music as PARAX, mostly late at night. Bluebell is out now.
              The rest of the time, trip hop, techno and metal are on repeat.
            </p>
            {/* Spotify's own player, lazy-loaded so it costs nothing until
                the panel is near. */}
            <iframe
              title="Bluebell by PARAX (Parastoo) on Spotify"
              src="https://open.spotify.com/embed/track/6P3SJQjN80ByD01PjDM7Ne?utm_source=generator"
              width="100%"
              height="152"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="block rounded-xl border-0"
            />
            <a
              href="https://open.spotify.com/artist/5VzWUWgP48Me9pmBY8Rwju"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white"
            >
              <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-[#8EC9FF]">
                PARAX on Spotify
              </span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Chapter>

      {/* 05 */}
      <Chapter last>
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-6">
            <Eyebrow>05 / What’s next</Eyebrow>
            <Heading>
              Still curious. <Accent>Still building.</Accent>
            </Heading>
            <Body>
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
            <ul className="mt-5 flex flex-wrap gap-2 md:mt-8 md:block md:border-t md:border-foreground/10">
              {["Product design", "Creative development", "Game experiences"].map(
                (item, i) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-2 rounded-full border border-foreground/15 px-3 py-1.5 text-sm md:gap-4 md:rounded-none md:border-0 md:border-b md:border-foreground/10 md:px-0 md:py-4"
                  >
                    <span className={`text-sm tabular-nums ${PINK}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="md:text-base">{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
          <div data-reveal className="lg:col-span-6">
            <Photo
              src="/images/about/web-summit.webp"
              alt="Parastoo sitting cross-legged on a giant laptop keyboard at the Dell Dream Desk, Web Summit Vancouver 2026"
              width={1200}
              height={800}
              parallax={false}
            />
            <p className="mt-3 text-sm text-muted">
              Web Summit Vancouver 2026, where I was on the backstage team.
            </p>
          </div>
        </div>
      </Chapter>

      <ContactSection lead="Have something in mind?" />
    </main>
  );
}

/**
 * One chapter in the 1200px column. Chapters after the first open with a thin
 * rule inside the column, so it lines up with the text; the tinted "chaos"
 * chapter carries its own panel instead, with tighter padding.
 */
function Chapter({
  children,
  className = "",
  first = false,
  tight = false,
}: {
  children: ReactNode;
  className?: string;
  first?: boolean;
  last?: boolean;
  tight?: boolean;
}) {
  const inner = first
    ? "pb-10 md:pb-28"
    : tight
      ? "py-2"
      : "border-t border-foreground/10 py-10 md:py-28";
  return (
    <section className={`px-6 md:px-10 ${className}`}>
      <div className={`mx-auto max-w-[1200px] ${inner}`}>{children}</div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className={`mb-3 text-[11px] font-medium uppercase tracking-[0.16em] md:mb-6 ${PINK}`}>
      {children}
    </p>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 font-serif text-[clamp(1.9rem,7.5vw,2.75rem)] md:mb-8 font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2.75rem,4vw,3.75rem)]">
      {children}
    </h2>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <em className={`italic ${PINK}`}>{children}</em>;
}

function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-3 max-w-[34rem] text-[0.9375rem] leading-[1.6] text-foreground/70 md:mb-4 md:text-[1.0625rem] md:leading-relaxed ${className}`}>
      {children}
    </p>
  );
}

/** A real photograph with a thin inset frame line, as in the art direction. */
function Photo({
  src,
  alt,
  width,
  height,
  priority = false,
  parallax = true,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  /** Off for photos whose edges matter (the Dell branding at Web Summit). */
  parallax?: boolean;
}) {
  return (
    <figure className="relative overflow-hidden bg-[#EFE8DF]">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized={unoptimized}
        sizes="(max-width: 1024px) 92vw, 560px"
        data-parallax={parallax || undefined}
        className={`block h-auto w-full ${parallax ? "scale-[1.1]" : ""}`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-4 border border-white/40"
      />
    </figure>
  );
}

/**
 * A few real photos in one frame, cross-fading slowly. Pauses while hovered
 * or focused, stays on the first photo with reduced motion, and the dots let
 * anyone pick a photo directly.
 */
function Slideshow({
  slides,
  label,
  aspect,
  priority = false,
  overlay,
}: {
  slides: { src: string; alt: string; caption?: string; position?: string }[];
  label: string;
  aspect: string;
  priority?: boolean;
  /** Decorative layer drawn over the photos, under the frame line. */
  overlay?: ReactNode;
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
      role="group"
      aria-roledescription="slideshow"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <figure className={`relative overflow-hidden bg-[#EFE8DF] ${aspect}`}>
        <div data-parallax className="absolute inset-x-0 -top-[5%] h-[110%]">
          {slides.map((slide, i) => (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              priority={priority && i === 0}
              unoptimized={unoptimized}
              sizes="(max-width: 1024px) 92vw, 560px"
              aria-hidden={i !== index}
              style={slide.position ? { objectPosition: slide.position } : undefined}
              className={`object-cover transition-opacity duration-[1400ms] ease-in-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        {overlay}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-4 border border-white/40"
        />
      </figure>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p key={index} className="min-h-5 animate-[fadeIn_1.4s_ease-in-out] text-sm text-muted" aria-live="polite">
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
 * The Incendio clip on loop, with a little magic drawn on top in sync with
 * it: a speech bubble pops up as she casts, golden sparks fly off the wand
 * on each flick, the lanterns twinkle as they light, and a few sparkles
 * float up when she turns to smile. Times and positions are measured from
 * the clip itself (percent of the frame). It loads nothing until near the
 * screen, only runs while visible, and with reduced motion is the still
 * photo.
 */
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; star: boolean };

// Wand tip during the two flicks: [time s, x %, y %].
const WAND: [number, number, number][] = [
  [0, 62, 42], [0.17, 71, 45], [0.33, 54, 45], [0.5, 48, 47], [0.62, 48, 47],
  [1.45, 49, 43], [1.9, 50, 46], [2.3, 52, 47], [2.5, 54, 45],
];
const FIRE = ["#FFD166", "#FF9F43", "#FFF1B8", "#FF7A59"];
const PIXIE = ["#FFF1B8", "#F9A8D4", "#FFD166", "#FFFFFF"];

function wandAt(t: number): [number, number] | null {
  const inCast = (t >= 0 && t <= 0.62) || (t >= 1.45 && t <= 2.5);
  if (!inCast) return null;
  for (let i = 0; i < WAND.length - 1; i++) {
    const [t0, x0, y0] = WAND[i];
    const [t1, x1, y1] = WAND[i + 1];
    if (t >= t0 && t <= t1) {
      const k = (t - t0) / (t1 - t0 || 1);
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
    }
  }
  return null;
}

function MagicClip({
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
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const bubble2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    const canvas = canvasRef.current;
    const bubble = bubbleRef.current;
    const bubble2 = bubble2Ref.current;
    if (!v || !canvas || !bubble || !bubble2 || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let sparks: Spark[] = [];
    let raf = 0;
    let last = performance.now();
    let lastT = 0;
    let carry = 0;

    const add = (x: number, y: number, palette: string[], burst: boolean) => {
      const a = burst ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.3) * 1.8;
      const sp = burst ? 0.02 + Math.random() * 0.05 : 0.05 + Math.random() * 0.12;
      const max = burst ? 500 + Math.random() * 500 : 450 + Math.random() * 550;
      sparks.push({
        x: (x / 100) * w,
        y: (y / 100) * h,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0,
        max,
        size: burst ? 3 + Math.random() * 4.5 : 2 + Math.random() * 3.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        star: Math.random() < (burst ? 0.8 : 0.35),
      });
    };

    const drawStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.32;
        const a = (i * Math.PI) / 4;
        ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const t = v.currentTime;
      if (t < lastT - 0.5) sparks = []; // the clip looped
      lastT = t;

      // Emit: wand sparks, lantern twinkles, smile sparkles.
      carry += dt;
      while (carry >= 12) {
        carry -= 12;
        const tip = wandAt(t);
        if (tip) for (let i = 0; i < 3; i++) add(tip[0], tip[1], FIRE, false);
        if (t >= 2.1 && t <= 3.4 && Math.random() < 0.35) add(56 + Math.random() * 26, 28 + Math.random() * 18, PIXIE, true);
        if (t >= 4.3 && t <= 5.4 && Math.random() < 0.4) add(10 + Math.random() * 34, 30 + Math.random() * 22, PIXIE, true);
      }

      // Bubbles pop in, wobble a little and fade: "Incendio!" on the cast,
      // "Nailed it." when she turns to smile.
      const pop = (el: HTMLElement, start: number, end: number, tilt: number) => {
        const bt = t - start;
        if (bt < 0 || bt > end - start) {
          el.style.opacity = "0";
          return;
        }
        const k = Math.min(bt / 0.18, 1);
        const scale = 0.6 + 0.4 * (1 - Math.pow(1 - k, 3)) + (k === 1 ? Math.sin(bt * 14) * 0.02 : 0);
        const fade = bt > end - start - 0.25 ? (end - start - bt) / 0.25 : 1;
        el.style.opacity = String(Math.max(0, Math.min(k * 2, 1) * fade));
        el.style.transform = `scale(${scale}) rotate(${tilt}deg)`;
      };
      pop(bubble, 0.05, 1.4, -4);
      pop(bubble2, 4.35, 5.45, 3);

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      sparks = sparks.filter((s) => (s.life += dt) < s.max);
      for (const s of sparks) {
        s.vy += 0.00018 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const k = s.life / s.max;
        ctx.globalAlpha = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
        ctx.fillStyle = s.color;
        if (s.star) drawStar(s.x, s.y, s.size * (1 + Math.sin(s.life / 60) * 0.25));
        else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        if (e.isIntersecting) {
          v.preload = "auto";
          v.play().catch(() => {});
          last = performance.now();
          raf = requestAnimationFrame(frame);
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <Image
        src={still}
        alt={label}
        fill
        unoptimized={unoptimized}
        sizes="(max-width: 768px) 80vw, 360px"
        className="object-cover object-[40%_30%]"
      />
    );
  }
  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover object-[40%_30%]"
      />
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        ref={bubbleRef}
        aria-hidden
        style={{ opacity: 0, transformOrigin: "80% 100%" }}
        className="pointer-events-none absolute left-[6%] top-[8%] rounded-2xl bg-white px-4 py-2.5 font-serif text-xl italic leading-none text-[#DB2777] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] md:text-2xl"
      >
        Incendio!
        <span className="absolute -bottom-1.5 right-6 h-4 w-4 rotate-45 rounded-sm bg-white" />
      </div>
      <div
        ref={bubble2Ref}
        aria-hidden
        style={{ opacity: 0, transformOrigin: "20% 100%" }}
        className="pointer-events-none absolute left-[40%] top-[22%] rounded-2xl bg-white px-4 py-2.5 font-serif text-xl italic leading-none text-[#DB2777] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] md:text-2xl"
      >
        Nailed it.
        <span className="absolute -bottom-1.5 left-6 h-4 w-4 rotate-45 rounded-sm bg-white" />
      </div>
    </>
  );
}
