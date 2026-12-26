"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Lightbox, { type LightboxImage } from "@/components/work/Lightbox";

/** Opens the "Look closer" viewer at a given screenshot. */
const ZoomContext = createContext<(src: string) => void>(() => {});

interface BlockImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type CaseStudyBlock =
  | { type: "text"; label?: string; title: string; body: string[] }
  | { type: "statement"; text: string }
  | (BlockImage & {
      type: "image";
      caption?: string;
      frame?: "browser" | "plain";
    })
  | {
      type: "split";
      label?: string;
      title: string;
      body: string[];
      images: BlockImage[];
      reverse?: boolean;
    }
  | {
      type: "pair";
      label?: string;
      title: string;
      body: string[];
      images: BlockImage[];
    }
  | { type: "phones"; label?: string; caption?: string; images: BlockImage[] }
  | { type: "reels"; label?: string; caption?: string; videos: BlockVideo[] }
  | { type: "todo"; title: string; note: string };

/** A vertical (9:16) video, e.g. a launch reel. */
interface BlockVideo {
  src: string;
  poster: string;
  title: string;
}

const unoptimized = process.env.NODE_ENV !== "production";
// Draft blocks (missing process images, outcome numbers) are visible while
// developing so the gaps are obvious, and never ship to the live site.
const showDrafts = process.env.NODE_ENV !== "production";

/**
 * Long-form case-study body. Text rises in, screenshots unmask upward as they
 * enter and settle from a slight zoom, and the statement line fills in word by
 * word on scroll. Everything is still readable with motion off.
 */
export default function CaseStudyBlocks({ blocks }: { blocks: CaseStudyBlock[] }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [zoomed, setZoomed] = useState<number | null>(null);

  // Every screenshot on the page, in reading order, for the viewer.
  const images = useMemo<LightboxImage[]>(() => {
    const list: LightboxImage[] = [];
    for (const block of blocks) {
      if (block.type === "image") list.push(block);
      if (block.type === "split" || block.type === "pair" || block.type === "phones") {
        list.push(...block.images);
      }
    }
    return list;
  }, [blocks]);
  const zoom = useMemo(
    () => (src: string) => {
      const i = images.findIndex((img) => img.src === src);
      if (i >= 0) setZoomed(i);
    },
    [images],
  );

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((el) => {
        const img = el.querySelector("img");
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 0% 0% 0% round 20px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.6 },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom 40%", scrub: true },
            },
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-statement]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll("span"),
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-phones] > *").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: 12 + i * 6 },
          {
            yPercent: -4 - i * 3,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <ZoomContext.Provider value={zoom}>
      <Lightbox
        images={images}
        index={zoomed}
        onChange={setZoomed}
        onClose={() => setZoomed(null)}
      />
      <div ref={rootRef} className="space-y-24 md:space-y-40">
        {blocks.map((block, i) => {
          const key = `${block.type}-${i}`;
          switch (block.type) {
            case "text":
              return (
                <section key={key} className="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-16">
                  <Label text={block.label} />
                  <div data-rise className="max-w-3xl">
                    <h2 className="font-serif text-[2rem] font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2.25rem,3.4vw,3.25rem)]">
                      {block.title}
                    </h2>
                    <Body paragraphs={block.body} />
                  </div>
                </section>
              );

            case "statement":
              return (
                <p
                  key={key}
                  data-statement
                  className="mx-auto max-w-4xl text-center font-serif text-4xl font-normal leading-[1.12] tracking-[-0.02em] md:text-[clamp(2.75rem,4.2vw,4rem)]"
                >
                  {block.text.split(" ").map((word, w) => (
                    <span key={w}>{word} </span>
                  ))}
                </p>
              );

            case "image":
              return (
                <figure key={key}>
                  <Shot
                    image={block}

                    framed={block.frame !== "plain"}
                    sizes="(max-width: 1280px) 100vw, 1200px"
                  />
                  {block.caption && <Caption text={block.caption} />}
                </figure>
              );

            case "split":
              return (
                <section key={key} className="grid items-start gap-10 md:grid-cols-12 md:gap-14">
                  <div
                    data-rise
                    // Copy stays in view while its screenshots scroll past.
                    className={`md:sticky md:top-28 md:col-span-4 ${block.reverse ? "md:order-2" : ""}`}
                  >
                    <Label text={block.label} inline />
                    <h2 className="mt-4 font-serif text-[2rem] font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2rem,2.6vw,2.6rem)]">
                      {block.title}
                    </h2>
                    <Body paragraphs={block.body} />
                  </div>
                  <div className={`space-y-6 md:col-span-8 ${block.reverse ? "md:order-1" : ""}`}>
                    {block.images.map((img) => (
                      <Shot
                        key={img.src}
                        image={img}
                        framed
                        sizes="(min-width: 768px) 66vw, 100vw"
                      />
                    ))}
                  </div>
                </section>
              );

            case "pair":
              return (
                <section key={key}>
                  <div className="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-16">
                    <Label text={block.label} />
                    <div data-rise className="max-w-3xl">
                      <h2 className="font-serif text-[2rem] font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(2.25rem,3.4vw,3.25rem)]">
                        {block.title}
                      </h2>
                      <Body paragraphs={block.body} />
                    </div>
                  </div>
                  <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {block.images.map((img) => (
                      <Shot
                        key={img.src}
                        image={img}
                        framed
                        sizes="(min-width: 768px) 50vw, 100vw"
                      />
                    ))}
                  </div>
                </section>
              );

            case "phones":
              return (
                <section
                  key={key}
                  className="overflow-hidden bg-[#F7F3EE] px-6 py-16 md:px-16 md:py-24"
                >
                  <div className="mx-auto mb-12 max-w-xl text-center">
                    <Label text={block.label} inline />
                    {block.caption && (
                      <p className="mt-4 text-base leading-relaxed text-foreground/70 md:text-lg">
                        {block.caption}
                      </p>
                    )}
                  </div>
                  <div
                    data-phones
                    className={`mx-auto grid items-start gap-3 md:gap-10 ${
                      block.images.length === 4
                        ? "max-w-6xl grid-cols-2 md:grid-cols-4"
                        : "max-w-4xl grid-cols-3"
                    }`}
                  >
                    {block.images.map((img) => (
                      <div
                        key={img.src}
                        className="relative aspect-[1170/2532] overflow-hidden rounded-[18px] border-[3px] border-foreground/90 bg-foreground shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] md:rounded-[38px] md:border-[6px]"
                      >
                        <Zoom src={img.src} alt={img.alt} className="absolute inset-0">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            unoptimized={unoptimized}
                            sizes="(min-width: 768px) 280px, 30vw"
                            className="object-cover object-top"
                          />
                        </Zoom>
                      </div>
                    ))}
                  </div>
                </section>
              );

            case "reels":
              return <Reels key={key} block={block} reduced={reduced} />;

            case "todo":
              if (!showDrafts) return null;
              return (
                <aside
                  key={key}
                  className="rounded-2xl border-2 border-dashed border-amber-500/60 bg-amber-50 p-8 text-amber-900 md:p-10"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.2em]">
                    Draft · hidden on the live site
                  </p>
                  <p className="mt-3 font-serif text-2xl">{block.title}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed md:text-base">
                    {block.note}
                  </p>
                </aside>
              );

            default:
              return null;
          }
        })}
      </div>
    </ZoomContext.Provider>
  );
}

function Label({ text, inline = false }: { text?: string; inline?: boolean }) {
  if (!text) return inline ? null : <span />;
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.16em] text-[#DB2777] ${
        inline ? "" : "md:sticky md:top-28 md:self-start md:pt-3"
      }`}
    >
      {text}
    </p>
  );
}

function Body({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mt-6 space-y-4 text-[17px] leading-[1.65] text-foreground/72 md:text-[1.2rem]">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </div>
  );
}

function Caption({ text }: { text: string }) {
  return (
    <figcaption className="mt-5 max-w-2xl text-[15px] leading-relaxed text-foreground/65 md:text-base">
      {text}
    </figcaption>
  );
}

/**
 * Vertical videos in phone-shaped frames. Each plays muted while it is on
 * screen and pauses when it leaves; sound is one tap away, and only one
 * reel is ever audible. With reduced motion nothing autoplays and the
 * browser's own controls are shown instead.
 */
function Reels({
  block,
  reduced,
}: {
  block: { label?: string; caption?: string; videos: BlockVideo[] };
  reduced: boolean;
}) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [audible, setAudible] = useState<number | null>(null);

  useEffect(() => {
    if (reduced) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        }
      },
      { threshold: 0.5 },
    );
    refs.current.forEach((v) => v && observer.observe(v));
    return () => observer.disconnect();
  }, [reduced]);

  const toggleSound = (i: number) => {
    const next = audible === i ? null : i;
    refs.current.forEach((v, j) => {
      if (!v) return;
      v.muted = j !== next;
      if (j === next) v.play().catch(() => {});
    });
    setAudible(next);
  };

  return (
    <section className="overflow-hidden bg-[#F7F3EE] px-4 py-16 md:px-16 md:py-24">
      <div className="mx-auto mb-12 max-w-xl text-center">
        <Label text={block.label} inline />
        {block.caption && (
          <p className="mt-4 text-base leading-relaxed text-foreground/70 md:text-lg">
            {block.caption}
          </p>
        )}
      </div>
      <div
        className={`mx-auto grid grid-cols-2 items-start gap-x-3 gap-y-8 md:gap-8 ${
          block.videos.length === 3 ? "max-w-4xl md:grid-cols-3" : "max-w-6xl md:grid-cols-4"
        }`}
      >
        {block.videos.map((video, i) => (
          <figure
            key={video.src}
            className={
              block.videos.length % 2 === 1 && i === block.videos.length - 1
                ? "col-span-2 mx-auto w-[calc(50%-0.375rem)] md:col-span-1 md:mx-0 md:w-auto"
                : undefined
            }
          >
            <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] border-[3px] border-foreground/90 bg-foreground shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] md:rounded-[30px] md:border-[5px]">
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                src={video.src}
                poster={video.poster}
                aria-label={video.title}
                muted
                loop
                playsInline
                preload="none"
                controls={reduced}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {!reduced && (
                <button
                  type="button"
                  onClick={() => toggleSound(i)}
                  aria-pressed={audible === i}
                  aria-label={`${audible === i ? "Mute" : "Play with sound"}: ${video.title}`}
                  className="absolute bottom-2 right-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/55 px-3 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-black/75 md:bottom-3 md:right-3"
                >
                  <SoundIcon on={audible === i} />
                  <span className="ml-1.5 hidden md:inline">
                    {audible === i ? "Sound on" : "Sound"}
                  </span>
                </button>
              )}
            </div>
            <figcaption className="mt-3 text-center text-sm text-foreground/70">
              {video.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6 9H3v6h3l5 4z" />
      {on ? (
        <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
      ) : (
        <path d="m16 9 5 6M21 9l-5 6" />
      )}
    </svg>
  );
}

/** A screenshot on the neutral stage, or bare when it is its own composition. */
function Shot({ image, framed, sizes }: { image: BlockImage; framed: boolean; sizes: string }) {
  const img = (
    <Zoom src={image.src} alt={image.alt}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        unoptimized={unoptimized}
        sizes={sizes}
        className="h-auto w-full"
      />
    </Zoom>
  );
  if (!framed) {
    return (
      <div data-shot className="overflow-hidden">
        {img}
      </div>
    );
  }
  return (
    <div data-shot className="overflow-hidden bg-[#F7F3EE] p-3 md:p-10">
      <div className="overflow-hidden rounded-md shadow-[0_20px_50px_-28px_rgba(60,40,20,0.3)] ring-1 ring-black/[0.05]">
        {img}
      </div>
    </div>
  );
}

/** Makes a screenshot open in the viewer, with a quiet "Look closer" hint. */
function Zoom({
  src,
  alt,
  className = "relative block",
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  children: ReactNode;
}) {
  const zoom = useContext(ZoomContext);
  return (
    <button
      type="button"
      onClick={() => zoom(src)}
      aria-label={`Look closer: ${alt}`}
      className={`group/zoom w-full cursor-zoom-in text-left ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1.5 text-xs text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100"
      >
        Look closer
      </span>
    </button>
  );
}
