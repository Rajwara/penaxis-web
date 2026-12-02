import type { Metadata } from "next";
import GameChangersEn from "@/app/(en)/game-changers/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = {
  title: "فريقنا - Penaxis",
  description: "تعرّف على الأشخاص وراء أعمال Penaxis في الاستراتيجية والتقنية والنمو في باكستان والإمارات وألمانيا وغيرها.",
  alternates: { canonical: "/ar/game-changers", languages: { en: "/game-changers", ar: "/ar/game-changers" } },
};

export default function Page() {
  return <GameChangersEn />;
}
