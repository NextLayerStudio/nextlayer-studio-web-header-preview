import type { Metadata } from "next";
import { Suspense } from "react";
import TerminForm from "./TerminForm";

export const metadata: Metadata = {
  title: "Vyberte si termín — NextLayer Studio",
  description: "Dohodnite si termín bezplatnej konzultácie s NextLayer Studio.",
  robots: { index: false, follow: false },
};

export default function TerminPage() {
  return (
    <Suspense fallback={null}>
      <TerminForm />
    </Suspense>
  );
}
