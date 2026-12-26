import type { Metadata } from "next";
import ConsultationLanding from "./ConsultationLanding";

export const metadata: Metadata = {
  title: "Bezplatná konzultácia — NextLayer Studio",
  description:
    "Máte firmu s históriou, ale online to nie je vidieť? Ozvite sa. Prvá konzultácia je zadarmo a nezáväzná — pozrieme sa na vaše sociálne siete a povieme, čo by sme spravili inak.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Bezplatná konzultácia — NextLayer Studio",
    description:
      "Produkcia a marketing pre zavedené značky. Prvá konzultácia je zadarmo a nezáväzná.",
    type: "website",
  },
};

export default function KonzultaciaPage() {
  return <ConsultationLanding />;
}
