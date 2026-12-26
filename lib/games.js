/**
 * The games shown on /games. Each one is played at game.parastoo.studio
 * (built and deployed from the parastoo-studio monorepo). To add a game,
 * add an entry here with a 4:3 poster in /public/images/games/.
 */
export const GAMES_SITE = "https://game.parastoo.studio";

export const games = [
  {
    slug: "knock-it-off",
    name: "Knock It Off",
    tagline: "Be the cat. Knock everything off the counter, and freeze the moment Linda looks.",
    category: "Casual web game",
    year: "2026",
    href: `${GAMES_SITE}/knock-it-off/`,
    poster: "/images/games/knock-it-off-v2.jpg",
    tags: ["Phone & desktop", "Daily challenge", "3 modes"],
  },
  {
    slug: "klox",
    name: "KLOX",
    tagline: "A calm block puzzle. Drag blocks, clear lines, breathe. No timers, no forced ads.",
    category: "Puzzle web game",
    year: "2026",
    href: `${GAMES_SITE}/klox/`,
    poster: "/images/games/klox.jpg",
    tags: ["Phone & desktop", "Daily puzzle", "100 levels"],
  },
  {
    slug: "bangerz",
    name: "bangerZ",
    tagline:
      "Make a banger with your mouth. Say 6 silly sounds and they become a real song, in a surprise genre.",
    category: "Music toy",
    year: "2026",
    href: `${GAMES_SITE}/bangerz/`,
    poster: "/images/games/bangerz-v2.jpg",
    tags: ["Phone & desktop", "Camera + mic", "7 genres"],
  },
];
