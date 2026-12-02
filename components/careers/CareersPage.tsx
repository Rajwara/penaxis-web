import Navbar from "@/components/Navbar";
// Same type system as /home-v2 (Big Shoulders + Wix Madefor Display).
import "@fontsource-variable/big-shoulders/opsz.css";
import "@fontsource-variable/wix-madefor-display/index.css";
import CareersHero from "@/components/CareersHero";
import CareersHub from "@/components/CareersHub";
import Footer from "@/components/Footer";
import type { Lang } from "@/lib/i18n";

// /careers (English) and /ar/careers (Arabic): hero + open roles.
export default function CareersPage({ lang = "en" }: { lang?: Lang }) {
  return (
    <>
      <Navbar />
      <main className="car-page">
        <CareersHero lang={lang} />
        <CareersHub />
      </main>
      <Footer />
    </>
  );
}
