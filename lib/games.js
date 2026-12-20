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
    poster: "/images/games/knock-it-off.jpg",
    tags: ["Phone & desktop", "Daily challenge", "3 modes"],
  },
];
