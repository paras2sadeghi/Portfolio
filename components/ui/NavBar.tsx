"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Arrow from "@/components/ui/Arrow";
import { profile } from "@/lib/content";

/**
 * Compact fixed header: flower and wordmark on the left, plain text links on
 * the right with a small magenta mark for hover (underline) and the current
 * page (dot). Only "Let's talk" gets a soft pill.
 *
 * Over the hero it is a dark, blurred band (measured at 5:1 or better against
 * the brightest part of the photo); once the hero has scrolled away it turns
 * into the solid page background.
 */
export default function NavBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduced = useReducedMotion();
  const [pastHero, setPastHero] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setPastHero(true);
      return;
    }

    if (reduced) {
      setPastHero(false);
      return;
    }

    // Triggered off the hero's own bottom edge, not the next section's, so
    // there is never a moment of white text on a white page.
    const hero = document.querySelector("#top");
    if (!hero) return;

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: hero,
      start: "bottom 4.5rem",
      onEnter: () => setPastHero(true),
      onLeaveBack: () => setPastHero(false),
    });

    return () => trigger.kill();
  }, [isHome, reduced, pathname]);

  // Preview switch while choosing a design: ?nav=a | b | c (remembered for
  // the session). Without it the current bar renders.
  const [variant, setVariant] = useState<"current" | "a" | "b" | "c">("current");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("nav");
    const saved = sessionStorage.getItem("nav-variant");
    const v = (q ?? saved) as "current" | "a" | "b" | "c" | null;
    if (v && ["current", "a", "b", "c"].includes(v)) {
      setVariant(v);
      sessionStorage.setItem("nav-variant", v);
    }
  }, []);

  const links = (
    <>
      <NavItem href="/work" active={pathname.startsWith("/work")} solid={pastHero}>
        Work
      </NavItem>
      <AboutItem active={pathname.startsWith("/about")} solid={pastHero} pill={variant !== "current"} />
      {profile.resumeUrl && (
        <NavItem href={profile.resumeUrl} external solid={pastHero}>
          Résumé
        </NavItem>
      )}
    </>
  );

  // withName: "always" | "desktop" (flower only on phones) | false
  const brand = (withName: "always" | "desktop" | false = "always") => (
    <Link
      href="/"
      className="group flex min-h-11 shrink-0 items-center gap-2 pr-2 text-base font-medium tracking-tight md:pr-3 md:text-lg"
    >
      <Image
        src="/brand/mark-64.png"
        alt=""
        aria-hidden
        width={64}
        height={64}
        className="h-5 w-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90 group-focus-visible:rotate-90 motion-reduce:transition-none md:h-6 md:w-6"
      />
      {withName ? (
        <span className={withName === "desktop" ? "max-md:sr-only" : profile.resumeUrl ? "max-[379px]:sr-only" : undefined}>
          {profile.name.split(" ")[0]}
        </span>
      ) : (
        <span className="sr-only">{profile.name.split(" ")[0]}</span>
      )}
    </Link>
  );

  const cta = (tone: "pink" | "light" | "soft") => (
    <Link
      href="/contact"
      aria-current={pathname.startsWith("/contact") ? "page" : undefined}
      className={`group ml-1 inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium tracking-tight transition-[background-color,color,transform] duration-300 active:scale-[0.97] md:px-4 md:text-sm ${
        tone === "pink"
          ? "bg-[#DB2777] text-white hover:bg-[#BE185D]"
          : tone === "light"
            ? "bg-white text-ink hover:bg-[#FCE7F3]"
            : pastHero
              ? "bg-foreground/[0.07] hover:bg-foreground/[0.12]"
              : "bg-white/15 hover:bg-white/25"
      }`}
    >
      Let’s talk{" "}
      <Arrow className="h-[0.8em] w-[0.8em] transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
    </Link>
  );

  const glass = pastHero
    ? "border-black/[0.06] bg-white/75 text-foreground shadow-[0_10px_30px_-14px_rgba(20,10,30,0.28)]"
    : "border-white/15 bg-black/35 text-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.5)]";

  if (variant === "a") {
    // A: one floating pill, centred, everything inside it.
    return (
      <header className="nav-bar pointer-events-none fixed inset-x-0 top-3 z-[90] flex justify-center px-3 md:top-4">
        <div
          className={`pointer-events-auto flex h-12 w-full max-w-[760px] items-center justify-between rounded-full border pl-4 pr-1.5 backdrop-blur-xl transition-[background-color,border-color,color] duration-500 md:h-14 md:pl-5 md:pr-2 ${glass}`}
        >
          {brand("desktop")}
          <nav aria-label="Primary" className="flex items-center">
            {links}
            {cta("pink")}
          </nav>
        </div>
      </header>
    );
  }

  if (variant === "b") {
    // B: three islands: the name, the links in the middle, the CTA.
    return (
      <header className="nav-bar pointer-events-none fixed inset-x-0 top-3 z-[90] flex items-center justify-between gap-2 px-3 md:top-4 md:px-6">
        <div className={`pointer-events-auto flex h-11 shrink-0 items-center rounded-full border pl-2.5 pr-0.5 backdrop-blur-xl transition-colors duration-500 md:h-12 md:px-4 ${glass}`}>
          {brand("desktop")}
        </div>
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex h-11 min-w-0 items-center rounded-full border px-1 backdrop-blur-xl transition-colors duration-500 md:absolute md:left-1/2 md:h-12 md:-translate-x-1/2 md:px-2 ${glass}`}
        >
          {links}
          <span className="pr-0.5 md:hidden">{cta("pink")}</span>
        </nav>
        <div className="pointer-events-auto hidden md:block">{cta("pink")}</div>
      </header>
    );
  }

  if (variant === "c") {
    // C: a compact dark capsule, always dark, the flower as the only brand.
    return (
      <header className="nav-bar pointer-events-none fixed inset-x-0 top-3 z-[90] flex justify-center px-3 md:top-5">
        <div className="pointer-events-auto flex h-12 items-center gap-1 rounded-full border border-white/10 bg-[#141014]/85 pl-3 pr-1.5 text-white shadow-[0_14px_40px_-14px_rgba(0,0,0,0.55)] backdrop-blur-xl md:h-[3.25rem] md:pl-4 md:pr-2">
          {brand(false)}
          <span aria-hidden className="mr-1 h-5 w-px bg-white/15" />
          <nav aria-label="Primary" className="flex items-center">
            <NavItem href="/work" active={pathname.startsWith("/work")} solid={false}>
              Work
            </NavItem>
            <AboutItem active={pathname.startsWith("/about")} solid={false} pill />
            {profile.resumeUrl && (
              <NavItem href={profile.resumeUrl} external solid={false}>
                Résumé
              </NavItem>
            )}
            {cta("light")}
          </nav>
        </div>
      </header>
    );
  }

  return (
    <header
      className={`nav-bar fixed left-0 top-0 z-[90] w-full border-b transition-[background-color,border-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        pastHero
          ? "border-foreground/8 bg-background/92 text-foreground backdrop-blur-md"
          : "border-white/10 bg-black/35 text-white backdrop-blur-md"
      }`}
    >
      <div className="flex h-12 items-center justify-between pl-3 pr-1 md:h-14 md:pl-10 md:pr-7">
        <Link
          href="/"
          className="group flex min-h-11 shrink-0 items-center gap-2 pr-2 text-base font-medium tracking-tight md:pr-3 md:text-lg"
        >
          <Image
            src="/brand/mark-64.png"
            alt=""
            aria-hidden
            width={64}
            height={64}
            // Signature detail: the flower turns a quarter on hover or focus.
            className="h-5 w-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90 group-focus-visible:rotate-90 motion-reduce:transition-none md:h-6 md:w-6"
          />
          {/* With the résumé link present there isn't room for the wordmark
              on the very smallest phones: it stays in the accessibility tree
              and the flower still carries the brand. */}
          <span className={profile.resumeUrl ? "max-[379px]:sr-only" : undefined}>
            {profile.name.split(" ")[0]}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center">
          {/* Work goes to the full work page. */}
          <NavItem
            href="/work"
            active={pathname.startsWith("/work")}
            solid={pastHero}
          >
            Work
          </NavItem>
          <AboutItem active={pathname.startsWith("/about")} solid={pastHero} pill={false} />
          {/* Only rendered once a résumé file exists (profile.resumeUrl), so
              the header never links to a missing PDF. */}
          {profile.resumeUrl && (
            <NavItem href={profile.resumeUrl} external solid={pastHero}>
              Résumé
            </NavItem>
          )}
          <NavItem
            href="/contact"
            cta
            active={pathname.startsWith("/contact")}
            solid={pastHero}
          >
            <span className="inline-flex items-center gap-1">
              Let’s talk <Arrow className="h-[0.8em] w-[0.8em]" />
            </span>
          </NavItem>
        </nav>
      </div>
    </header>
  );
}

/**
 * About, with a tiny round photo so it reads as "meet the person", not just
 * another link: on hover the photo pops and tilts and a pink ring draws in.
 */
function AboutItem({ active, solid, pill }: { active: boolean; solid: boolean; pill: boolean }) {
  const tone = solid
    ? active
      ? "text-foreground"
      : "text-foreground/75 hover:text-foreground"
    : active
      ? "text-white"
      : "text-white/85 hover:text-white";
  return (
    <Link
      href="/about"
      aria-current={active ? "page" : undefined}
      className={`group relative flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap px-2 text-[13px] font-medium tracking-tight transition-colors duration-300 md:px-3 md:text-sm ${tone}`}
    >
      <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full ring-2 ring-white/70 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-[1.18] group-hover:ring-[#EC4899] group-focus-visible:scale-[1.18] group-focus-visible:ring-[#EC4899] motion-reduce:transition-none">
        <Image src="/images/about/avatar.webp" alt="" aria-hidden fill sizes="24px" className="object-cover" />
      </span>
      About
      {pill && active && (
        <span aria-hidden className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#ec4899]" />
      )}
      {!pill && (
        <>
          <span aria-hidden className="absolute bottom-2 left-[2.4rem] right-2 h-px origin-left scale-x-0 bg-[#ec4899] transition-transform duration-300 ease-out group-hover:scale-x-100 md:right-3" />
          {active && <span aria-hidden className="absolute bottom-1.5 left-[calc(50%+0.9rem)] h-1 w-1 -translate-x-1/2 rounded-full bg-[#ec4899]" />}
        </>
      )}
    </Link>
  );
}

interface NavItemProps {
  href: string;
  children: ReactNode;
  /** True when the bar is on the solid (light) background. */
  solid: boolean;
  active?: boolean;
  external?: boolean;
  cta?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

function NavItem({
  href,
  children,
  solid,
  active = false,
  external = false,
  cta = false,
  onClick,
}: NavItemProps) {
  // Every link is a full 44px-tall target even though the header is compact.
  const base =
    "group relative flex min-h-11 shrink-0 items-center whitespace-nowrap px-2 text-[13px] font-medium tracking-tight transition-colors duration-300 md:px-3.5 md:text-sm";
  const tone = solid
    ? active
      ? "text-foreground"
      : "text-foreground/70 hover:text-foreground"
    : active
      ? "text-white"
      : "text-white/85 hover:text-white";

  const inner = cta ? (
    <span
      className={`rounded-full px-2.5 py-1.5 transition-colors duration-300 md:px-3.5 ${
        solid
          ? "bg-foreground/[0.06] group-hover:bg-foreground/[0.11]"
          : "bg-white/15 group-hover:bg-white/25"
      }`}
    >
      {children}
    </span>
  ) : (
    <>
      {children}
      {/* Hover and keyboard focus: a thin magenta line draws in. */}
      <span
        aria-hidden
        className="absolute inset-x-2 bottom-2 h-px origin-left scale-x-0 bg-[#ec4899] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none md:inset-x-3.5"
      />
      {/* Current page or section: a small magenta dot. */}
      {active && (
        <span
          aria-hidden
          className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#ec4899]"
        />
      )}
    </>
  );

  const className = `${base} ${tone}`;
  const current = active ? ("page" as const) : undefined;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-current={current} onClick={onClick}>
      {inner}
    </Link>
  );
}
