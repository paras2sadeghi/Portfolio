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
              Professional fixer. <Accent>Occasional breaker.</Accent>
            </Heading>
            <Body>
              As a kid, I fixed things around the house. Well, most of the time.
              The rest of the time I broke them. Either way, I had to know how
              they worked, and I was just as in love with art.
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
          <div data-reveal className="lg:col-span-6 lg:col-start-7">
            <ThinkingList />
          </div>
        </div>
      </Chapter>

      {/* 03: what she has designed, for anyone scanning for skills. */}
      <Chapter>
        <div className="grid gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow>03 / What I design</Eyebrow>
            <Heading>
              SaaS, games, AI, health. <Accent>A bit of everything.</Accent>
            </Heading>
            <Body>
              Six years, four cities and a lot of very different products. Web,
              mobile, B2B and consumer, from the first sketch to shipped.
            </Body>
            <div className="mt-5 hidden md:block">
              <SkillRow label="Skills" items={SKILLS} />
              <SkillRow label="Tools" items={TOOLS} />
            </div>
          </div>
          <div data-reveal className="lg:col-span-7">
            <ul className="grid grid-cols-2 border-t border-foreground/10">
              {DESIGNED.map((d) => (
                <li key={d.area} className="border-b border-foreground/10 py-2.5 pr-3 odd:border-r odd:border-r-foreground/10 even:pl-4 md:py-5 md:even:pl-6">
                  <span className="block font-serif text-[1.05rem] leading-tight md:text-[1.4rem]">{d.area}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted md:mt-1 md:text-sm">
                    {d.href ? (
                      <Link href={d.href} className="underline decoration-foreground/20 underline-offset-[3px] transition-colors hover:text-[#DB2777] hover:decoration-[#DB2777]">
                        {d.example}
                      </Link>
                    ) : (
                      d.example
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 md:hidden">
              <SkillRow label="Skills" items={SKILLS} />
            </div>
          </div>
        </div>
      </Chapter>

      {/* 04: a compact warm panel; the words on one side and one
          unhinged, cute photo on the other. */}
      <Chapter tight className="pb-8 md:pb-28">
        <div
          data-reveal
          className="grid items-center gap-5 overflow-hidden rounded-2xl bg-[#F1E9DF] p-5 sm:p-10 md:grid-cols-12 md:gap-12 md:p-14"
        >
          <div className="md:col-span-7">
            <Eyebrow>04 / How I handle a deadline</Eyebrow>
            <h2 className="mb-4 max-w-[16ch] font-serif text-[clamp(1.9rem,7vw,2.5rem)] md:mb-6 font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2.4rem,3.4vw,3.1rem)]">
              Chaos? <Accent>Surprisingly, I’m pretty good at it.</Accent>
            </h2>
            <Body>
              Give me a tricky problem or a deadline that’s getting uncomfortably
              close, and something clicks. I focus, connect the dots and get it
            done.
            </Body>
            <Body className="mb-0">
              I was diagnosed with ADHD, and it’s part of how I work. On an
              ordinary Tuesday, a tiny visual detail can take all afternoon. When
              it really matters, I hyperfocus.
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

      {/* 05 */}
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
                { src: "/images/about/reading-ledge.webp", alt: "Reading a book on the edge of a high stone balustrade, sneakers up, an old town and its bell tower below", caption: "Reading at a height, for the drama.", position: "50% 100%" },
              ]}
            />
          </div>
          <div data-reveal className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <Eyebrow>05 / In my spare time</Eyebrow>
            <Heading>
              Off the clock, <Accent>still making things.</Accent>
            </Heading>
            <Body>
              I write music, paint and read way too many books. The library is my
              happy place.
            </Body>
            <Body>
              I love a room full of people, and just as much a long hike to
              somewhere nobody else goes. Everything looks better from another
              angle.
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
              className="photo-grade object-cover object-[50%_22%] sm:object-center"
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

      {/* 06 */}
      <Chapter last>
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-6">
            <Eyebrow>06 / What’s next</Eyebrow>
            <Heading>
              Becoming a design engineer. <Accent>One app at a time.</Accent>
            </Heading>
            <Body>
              I design end to end, from the first idea and early prototypes all
              the way to the finished product.
            </Body>
            <Body>
              Now I’m learning new languages and building apps from scratch.{" "}
              <Link
                href="/work/audio-twin"
                className="text-foreground underline decoration-[#DB2777]/50 underline-offset-4 transition-colors hover:decoration-[#DB2777]"
              >
                Audio Twin Finder
              </Link>{" "}
              went from idea to live app in 24 hours.
            </Body>
            <Body>
              I love learning new things, and{" "}
              <strong className="font-medium text-foreground">
                I’m open to new opportunities.
              </strong>
            </Body>
            <ul className="mt-5 hidden flex-wrap gap-2 md:mt-8 md:block md:border-t md:border-foreground/10">
              {["Product design", "Design engineering", "Game experiences"].map(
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
 * "How I think": three principles, each with proof from the work. A row
 * opens on hover (or tap, on phones) to show a real example, a thumbnail
 * and a link to the case study. Every example is a fact from that case
 * study.
 */
const THINKING = [
  {
    title: "See the bigger picture.",
    line: "Ideas, connections and possibilities, all at once.",
    example:
      "Audio Twin Finder: Wrapped gave everyone a twin, then kept them anonymous. I built the missing piece, so the two of you can find each other.",
    thumb: "/images/work/hover/audio-twin-2.webp",
    thumbAlt: "Audio Twin Finder showing a twin's city, age and star sign",
    href: "/work/audio-twin",
  },
  {
    title: "Obsess over the little things.",
    line: "The details are what make an experience feel right.",
    example:
      "Safes Family: parents set a safe place's radius with a slider, from 50 to 500 metres, and watch the circle grow on the map.",
    thumb: "/images/work/hover/safes-family-crop.webp",
    thumbAlt: "Safes Family geofence screens with a radius slider and a circle on the map",
    href: "/work/safes-family",
  },
  {
    title: "Never stop experimenting.",
    line: "There’s always something new worth learning.",
    example:
      "Fang & Rung: snakes and ladders, redesigned as a cozy game. Short rounds, readable boards and motion that celebrates progress.",
    thumb: "/images/work/hover/fang-rung-1.webp",
    thumbAlt: "Fang & Rung game screens on a laptop and two phones",
    href: "/work/fang-rung",
  },
];

/** "What I design": product areas, each with a real project from the site. */
const DESIGNED: { area: string; example: string; href?: string }[] = [
  { area: "SaaS & B2B", example: "Huddle, Sadax Studio", href: "/work/huddle" },
  { area: "AI products", example: "Roobinium", href: "/work/roobinium" },
  { area: "Healthcare", example: "Flash Pharmacy", href: "/work/flash-pharmacy" },
  { area: "Mobile apps", example: "Safes Family, iOS & Android", href: "/work/safes-family" },
  { area: "Games", example: "Fang & Rung", href: "/work/fang-rung" },
  { area: "Consumer apps", example: "Audio Twin Finder", href: "/work/audio-twin" },
  { area: "Wellbeing", example: "Bloom", href: "/work/bloom" },
  { area: "Design systems", example: "40+ screens, one system", href: "/work/safes-family" },
];
const SKILLS = ["Product strategy", "UX research", "Interaction design", "Prototyping", "Design systems"];
const TOOLS = ["Figma", "FigJam", "Adobe", "AI tools", "React", "TypeScript"];

function SkillRow({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-1.5">
      <span className={`mr-1 text-[11px] font-medium uppercase tracking-[0.16em] ${PINK}`}>{label}</span>
      {items.map((it) => (
        <span key={it} className="rounded-full border border-foreground/15 px-2.5 py-1 text-xs">
          {it}
        </span>
      ))}
    </div>
  );
}

function ThinkingList() {
  const [open, setOpen] = useState<number | null>(null);
  const canHover = useRef(false);
  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover)").matches;
  }, []);

  return (
    <ol onMouseLeave={() => canHover.current && setOpen(null)}>
      {THINKING.map((item, i) => {
        const isOpen = open === i;
        const panelId = `thinking-${i}`;
        return (
          <li
            key={item.title}
            onMouseEnter={() => canHover.current && setOpen(i)}
            className="group border-t border-foreground/10 last:border-b"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-3.5 text-left md:grid-cols-[4.5rem_1fr_auto] md:py-6"
            >
              <span
                className={`font-serif text-3xl italic leading-none transition-transform duration-300 md:text-5xl ${PINK} ${
                  isOpen ? "-rotate-6" : ""
                }`}
              >
                {i + 1}
              </span>
              <span className={`transition-transform duration-300 ${isOpen ? "translate-x-1" : ""}`}>
                <span className="block font-serif text-xl font-normal tracking-[-0.01em] md:text-[1.75rem]">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm text-muted md:text-base">{item.line}</span>
              </span>
              <span
                aria-hidden
                className={`self-center text-lg leading-none text-foreground/40 transition-transform duration-300 ${
                  isOpen ? "rotate-45 text-[#DB2777]" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              inert={!isOpen}
              aria-label={`Example: ${item.title}`}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="mb-4 ml-[3.5rem] flex items-center gap-4 rounded-xl bg-[#FDF2F8] p-3 md:mb-6 md:ml-[5.5rem]">
                  <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg bg-white md:w-32">
                    {isOpen && (
                      <Image
                        src={item.thumb}
                        alt={item.thumbAlt}
                        fill
                        unoptimized={unoptimized}
                        sizes="128px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm leading-snug text-foreground/80">{item.example}</p>
                    <Link
                      href={item.href}
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#DB2777] underline-offset-4 hover:underline"
                    >
                      See the case study <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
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
        className={`photo-grade block h-auto w-full ${parallax ? "scale-[1.1]" : ""}`}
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
              className={`photo-grade object-cover transition-opacity duration-[1400ms] ease-in-out ${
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
 * The Incendio clip on loop, with one quiet touch of magic: small star
 * glints twinkle on the lanterns once they light. Lantern areas are measured
 * from the clip (percent of the frame). It loads nothing until near the
 * screen, only runs while visible, and with reduced motion is the still
 * photo.
 */
type Glint = { x: number; y: number; life: number; max: number; size: number };

// Where the lit lanterns are, by time: [from s, to s, x range %, y range %].
const LANTERNS: [number, number, [number, number], [number, number]][] = [
  [2.1, 3.5, [58, 80], [30, 45]],
  [3.5, 5.5, [60, 92], [26, 48]],
];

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

  useEffect(() => {
    const v = videoRef.current;
    const canvas = canvasRef.current;
    if (!v || !canvas || reduced) return;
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

    let glints: Glint[] = [];
    let raf = 0;
    let last = performance.now();
    let lastT = 0;
    let carry = 0;

    // A four-point star with a soft glow, drawn in place: it grows and
    // fades like a glint of light, then is gone.
    const drawGlint = (g: Glint) => {
      const k = g.life / g.max;
      const a = Math.sin(k * Math.PI);
      const r = g.size * (0.5 + a * 0.7);
      ctx.globalAlpha = a * 0.9;
      const glow = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, r * 2.2);
      glow.addColorStop(0, "rgba(255,244,214,0.55)");
      glow.addColorStop(1, "rgba(255,244,214,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(g.x, g.y, r * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFF8E7";
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.18;
        const ang = (i * Math.PI) / 4;
        ctx.lineTo(g.x + Math.cos(ang) * rad, g.y + Math.sin(ang) * rad);
      }
      ctx.closePath();
      ctx.fill();
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const t = v.currentTime;
      if (t < lastT - 0.5) glints = []; // the clip looped
      lastT = t;

      carry += dt;
      while (carry >= 100) {
        carry -= 100;
        const zone = LANTERNS.find(([from, to]) => t >= from && t < to);
        if (zone && Math.random() < 0.55) {
          const [, , [x0, x1], [y0, y1]] = zone;
          glints.push({
            x: ((x0 + Math.random() * (x1 - x0)) / 100) * w,
            y: ((y0 + Math.random() * (y1 - y0)) / 100) * h,
            life: 0,
            max: 700 + Math.random() * 500,
            size: 3 + Math.random() * 3.5,
          });
        }
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      glints = glints.filter((g) => (g.life += dt) < g.max);
      for (const g of glints) drawGlint(g);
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
        className="photo-grade object-cover object-[40%_30%]"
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
        className="photo-grade absolute inset-0 h-full w-full object-cover object-[40%_30%]"
      />
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
    </>
  );
}
