import ScrollProvider from "@/components/ScrollProvider";
import Cursor from "@/components/ui/Cursor";
import NavBar from "@/components/ui/NavBar";
import PageTransition from "@/components/PageTransition";
import AboutPage from "@/components/pages/AboutPage";

export const metadata = {
  title: "About",
  description:
    "About Parastoo Sadeghi: grew up in Iran, studied filmmaking, wrote UX copy, founded a startup, then became a product designer. Now designing and coding in Vancouver.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    title: "About Parastoo Sadeghi",
    url: "/about",
    firstName: "Parastoo",
    lastName: "Sadeghi",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Parastoo Sadeghi, product designer in Vancouver",
      },
    ],
  },
};

export default function AboutRoute() {
  return (
    <ScrollProvider>
      <Cursor />
      <NavBar />
      <PageTransition>
        <AboutPage />
      </PageTransition>
    </ScrollProvider>
  );
}
