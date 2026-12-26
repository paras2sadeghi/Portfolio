import { SITE_URL } from "@/lib/content";
import { projects, workHref } from "@/lib/projects";
import { posterFor } from "@/lib/posters";

// Images listed per page help image search tie Parastoo Sadeghi's name to
// her own photos and work, instead of guessing.
const abs = (path) => `${SITE_URL}${path.split("?")[0]}`;

export default function sitemap() {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1, images: ["/images/home/personal-sofa.webp", "/opengraph-image.jpg"] },
    { path: "/work", priority: 0.9, images: [] },
    {
      path: "/games",
      priority: 0.7,
      images: ["/images/games/knock-it-off-v2.jpg", "/images/games/klox.jpg"],
    },
    {
      path: "/about",
      priority: 0.8,
      images: [
        "/images/about/umbrella-looking-back.webp",
        "/images/about/umbrella-profile.webp",
        "/images/about/web-summit.webp",
        "/images/about/library.webp",
        "/images/about/lake-louise.webp",
        "/images/about/bluebell-out-now.webp",
      ],
    },
    { path: "/contact", priority: 0.6, images: [] },
  ];

  return [
    ...pages.map(({ path, priority, images }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority,
      ...(images.length ? { images: images.map(abs) } : {}),
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}${workHref(p.slug)}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
      images: [abs(posterFor(p))].filter((u) => u !== SITE_URL),
    })),
  ];
}
